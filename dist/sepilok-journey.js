(() => {
  'use strict';

  const planner = document.querySelector('[data-route-planner]');
  const map = planner.querySelector('.sepilok-map');
  const mapStage = map.querySelector('.sepilok-map-stage');
  const landmarks = [...mapStage.querySelectorAll('.sepilok-landmark-art, .sepilok-landmark-name')];
  const stopMarkers = [...mapStage.querySelectorAll('.sepilok-point')];
  const destinationArt = stopMarkers.at(-1).querySelector('.sepilok-landmark-art');
  const pinDots = stopMarkers.map(stop => stop.querySelector('.sepilok-pin-dot'));
  const labels = stopMarkers.map(stop => stop.querySelector('.sepilok-landmark-name'));
  const fallbackRoad = mapStage.querySelector('.sepilok-route-line');
  const drawnRoad = mapStage.querySelector('[data-drawn-route]');
  const roadLayers = [...drawnRoad.querySelectorAll('[data-route-layer]')];
  const van = planner.querySelector('[data-van]');
  const legCard = map.querySelector('[data-leg-card]');
  const legPanels = [...legCard.querySelectorAll('[data-leg-panel]')];
  const controls = planner.querySelector('[data-ride-controls]');
  const button = controls.querySelector('[data-ride-button]');
  const status = map.querySelector('[data-ride-status]');

  const points = JSON.parse(map.dataset.path);
  const batu14 = Number(map.dataset.batu14Index);
  const distances = [0];
  for (let i = 1; i < points.length; i++) {
    const [x, y] = points[i];
    const [previousX, previousY] = points[i - 1];
    const distance = Math.hypot((x - previousX) * 9, (y - previousY) * 5.85);
    distances.push(distances[i - 1] + distance);
  }
  const totalDistance = distances.at(-1);
  const firstLegDistance = distances[batu14];

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobileLayout = window.matchMedia('(max-width: 560px)');
  const pickupDuration = 1100;
  const firstLegDuration = 6500;
  const secondLegDuration = 3200;
  const duration = pickupDuration + firstLegDuration + secondLegDuration;
  let elapsed = 0;
  let routeDistance = 0;
  let mapPoints = points;
  let geometry;
  let lastFrame;
  let animationFrame;
  let state = 'ready';

  function clamp(value, max) {
    return Math.max(0, Math.min(max, value));
  }

  function placeVan(distance) {
    routeDistance = Math.min(totalDistance, Math.max(0, distance));
    const end = distances.findIndex(pointDistance => pointDistance >= routeDistance);
    const start = Math.max(0, end - 1);
    const portion = end === start ? 0 : (routeDistance - distances[start]) / (distances[end] - distances[start]);
    const [startX, startY] = mapPoints[start];
    const [endX, endY] = mapPoints[end];
    const x = startX + (endX - startX) * portion;
    const y = startY + (endY - startY) * portion;
    van.style.setProperty('--van-x', `${x}%`);
    van.style.setProperty('--van-y', `${y}%`);
    const parking = reducedMotion.matches
      ? Number(routeDistance === 0)
      : 1 - Math.min(1, Math.max(0, (elapsed - pickupDuration) / 500));
    clearLandmarks(x, y, parking);
  }

  function layoutRoad(stage, vanWidth, vanHeight, airportRadius) {
    const {width, height} = stage;
    const [sourceAirportX, sourceAirportY] = points[0];
    const [sourceBatuX, sourceBatuY] = points[batu14];
    const sourceDestinationY = points.at(-1)[1];
    const airportLabel = labels[0].getBoundingClientRect();
    const batuLabel = labels[1].getBoundingClientRect();
    const airportX = Math.min(width * .79, width - vanWidth - airportRadius - 18);
    const airportY = Math.max(height * .31, airportLabel.bottom - stage.top + vanHeight * .88 + 8);
    const batuX = (batuLabel.left + batuLabel.right) / 2 - stage.left;
    const batuY = batuLabel.bottom - stage.top + 10 + pinDots[1].getBoundingClientRect().height / 2;
    const destinationY = height * sourceDestinationY / 100;
    const airportShiftY = airportY - height * sourceAirportY / 100;
    const batuShiftY = batuY - height * sourceBatuY / 100;

    return points.map(([x, y], i) => {
      const fraction = (x - sourceBatuX) / (sourceAirportX - sourceBatuX);
      const projectedX = batuX + (airportX - batuX) * fraction;
      const blend = Math.max(0, Math.min(1, fraction));
      const projectedY = i <= batu14
        ? y * height / 100 + batuShiftY + (airportShiftY - batuShiftY) * blend
        : batuY + (destinationY - batuY) * (y - sourceBatuY) / (sourceDestinationY - sourceBatuY);
      return [projectedX * 100 / width, projectedY * 100 / height];
    });
  }

  function drawRoad(width, height) {
    const segments = document.createDocumentFragment();
    for (let i = 1; i < mapPoints.length; i++) {
      const [startX, startY] = mapPoints[i - 1];
      const [endX, endY] = mapPoints[i];
      const dx = (endX - startX) * width / 100;
      const dy = (endY - startY) * height / 100;
      const segment = document.createElement('span');
      segment.style.left = `${startX}%`;
      segment.style.top = `${startY}%`;
      segment.style.setProperty('--segment-length', `${Math.hypot(dx, dy)}px`);
      segment.style.setProperty('--segment-angle', `${Math.atan2(dy, dx)}rad`);
      segments.append(segment);
    }
    for (const layer of roadLayers) layer.replaceChildren(segments.cloneNode(true));
    fallbackRoad.hidden = true;
    drawnRoad.hidden = false;
  }

  function measureMap() {
    const stage = mapStage.getBoundingClientRect();
    if (!stage.width || !stage.height) return;
    const vanWidth = van.offsetWidth;
    const vanHeight = van.offsetHeight;
    const airportRadius = pinDots[0].getBoundingClientRect().width / 2;
    mapPoints = layoutRoad(stage, vanWidth, vanHeight, airportRadius);
    [0, batu14, mapPoints.length - 1].forEach((index, i) => {
      const [x, y] = mapPoints[index];
      stopMarkers[i].style.setProperty('--pin-x', `${x}%`);
      stopMarkers[i].style.setProperty('--pin-y', `${y}%`);
    });
    if (mobileLayout.matches) {
      const [destinationX] = mapPoints.at(-1);
      const parkedLeft = clamp(stage.width * destinationX / 100 - vanWidth / 2, stage.width - vanWidth);
      const parkedRight = parkedLeft + van.getBoundingClientRect().width;
      mapStage.style.setProperty('--destination-art-x', `${parkedRight + 5}px`);
    }
    drawRoad(stage.width, stage.height);
    const landmarksBounds = landmarks.map(landmark => {
      const bounds = landmark.getBoundingClientRect();
      return {
        left: bounds.left - stage.left,
        top: bounds.top - stage.top,
        right: bounds.right - stage.left,
        bottom: bounds.bottom - stage.top,
        isDestinationArt: landmark === destinationArt,
      };
    });
    const lowestRoad = Math.max(...mapPoints.map(([, y]) => y)) * stage.height / 100;
    const lowestLandmark = Math.max(...landmarksBounds.map(landmark => landmark.bottom));
    // Bring the mobile cards up to the map content while leaving room for the moving van.
    const vanFloor = mobileLayout.matches
      ? Math.min(stage.height, Math.max(lowestLandmark, lowestRoad + vanHeight + 8) + 12)
      : stage.height;
    map.style.setProperty('--mobile-readout-offset', `${vanFloor - stage.height}px`);
    status.style.setProperty('--ride-status-height', `${legCard.getBoundingClientRect().height * .6}px`);

    geometry = {
      width: stage.width, height: stage.height,
      vanWidth, vanHeight, vanFloor, airportRadius,
      landmarks: landmarksBounds,
    };
    placeVan(routeDistance);
  }

  function clearLandmarks(x, y, parking) {
    const {width, height, vanWidth, vanHeight, vanFloor, airportRadius, landmarks} = geometry;
    const mobileFinalLeg = mobileLayout.matches && routeDistance >= firstLegDistance;
    const obstacles = mobileFinalLeg ? landmarks.filter(box => !box.isDestinationArt) : landmarks;
    const anchorX = width * x / 100;
    const anchorY = height * y / 100;
    const preferredX = anchorX - vanWidth / 2 + parking * (vanWidth / 2 + airportRadius + 8);
    const preferredY = anchorY - vanHeight * (.88 - parking * .38);
    const gap = 8;
    const xs = [preferredX];
    if (!mobileFinalLeg) xs.push(...obstacles.flatMap(box => [box.left - vanWidth - gap, box.right + gap]));
    const ys = [preferredY, ...obstacles.flatMap(box => [box.top - vanHeight - gap, box.bottom + gap])];
    let bestX = clamp(preferredX, width - vanWidth);
    let bestY = clamp(preferredY, vanFloor - vanHeight);
    let bestDistance = Infinity;

    // Keep the road anchor exact. Find the closest clear spot for the wider artwork.
    for (const candidateX of xs) {
      const left = clamp(candidateX, width - vanWidth);
      for (const candidateY of ys) {
        const top = clamp(candidateY, vanFloor - vanHeight);
        const overlaps = obstacles.some(box =>
          left < box.right + gap && left + vanWidth > box.left - gap &&
          top < box.bottom + gap && top + vanHeight > box.top - gap,
        );
        const distance = (left - preferredX) ** 2 * 1.5 + (top - preferredY) ** 2;
        if (!overlaps && distance < bestDistance) {
          bestX = left;
          bestY = top;
          bestDistance = distance;
        }
      }
    }
    van.style.setProperty('--van-offset-x', `${bestX - anchorX}px`);
    van.style.setProperty('--van-offset-y', `${bestY - anchorY}px`);
  }

  function setStatus(message) {
    if (status.textContent !== message) status.textContent = message;
  }

  function updateLeg(index, progress) {
    const active = String(index);
    if (legCard.dataset.activeLeg !== active) {
      legCard.dataset.activeLeg = active;
      legPanels.forEach((panel, i) => panel.setAttribute('aria-hidden', String(i !== index)));
    }
    legCard.style.setProperty('--leg-progress', progress);
  }

  function draw(now) {
    elapsed = Math.min(duration, elapsed + (lastFrame === undefined ? 0 : now - lastFrame));
    lastFrame = now;

    const drivingTime = Math.max(0, elapsed - pickupDuration);
    const turningAtBatu14 = drivingTime >= firstLegDuration;
    const progress = turningAtBatu14
      ? (drivingTime - firstLegDuration) / secondLegDuration
      : drivingTime / firstLegDuration;
    const start = turningAtBatu14 ? firstLegDistance : 0;
    const end = turningAtBatu14 ? totalDistance : firstLegDistance;
    const distance = reducedMotion.matches && elapsed < duration
      ? start
      : start + (end - start) * progress;
    placeVan(distance);
    updateLeg(turningAtBatu14 ? 1 : 0, progress);

    if (elapsed >= duration) {
      state = 'arrived';
      van.dataset.phase = 'arrived';
      setStatus('You’ve arrived at Sepilok!');
      button.textContent = 'Replay the ride';
      return;
    }

    const pickingUp = elapsed < pickupDuration;
    van.dataset.phase = pickingUp ? 'pickup' : 'driving';
    if (pickingUp) setStatus('Longs Borneo is picking you up at Sandakan Airport.');
    else if (turningAtBatu14) setStatus('Past Batu 14 and on the way to Sepilok.');
    else setStatus('On the road to Batu 14.');

    animationFrame = requestAnimationFrame(draw);
  }

  button.addEventListener('click', () => {
    if (state === 'playing') {
      cancelAnimationFrame(animationFrame);
      state = 'paused';
      van.dataset.phase = 'paused';
      setStatus('Ride paused.');
      button.textContent = 'Resume ride';
      return;
    }

    if (state === 'arrived') {
      elapsed = 0;
      placeVan(0);
    }

    if (state !== 'paused') {
      const bounds = mapStage.getBoundingClientRect();
      if (bounds.top < 0 || bounds.bottom > window.innerHeight) {
        mapStage.scrollIntoView({block:'center', behavior:reducedMotion.matches ? 'instant' : 'smooth'});
      }
    }

    state = 'playing';
    lastFrame = undefined;
    button.removeAttribute('data-ride-ready');
    button.textContent = 'Pause ride';
    draw(performance.now());
  });

  van.hidden = false;
  controls.hidden = false;
  status.hidden = false;
  measureMap();
  const resize = new ResizeObserver(measureMap);
  for (const element of [mapStage, legCard, ...landmarks]) resize.observe(element);
})();
