(() => {
  'use strict';

  const hero = document.querySelector('[data-labuk-hero]');
  if (!hero) return;
  const scene = hero.querySelector('.labuk-scene');
  const crossing = hero.querySelector('.labuk-crossing');
  const panorama = crossing.querySelector('.labuk-panorama');
  const branch = crossing.querySelector('.labuk-branch');
  const walkers = [...crossing.querySelectorAll('.labuk-walker')].map((element, index) => ({
    element,
    sprite: element.querySelector('img'),
    phase: [0, .34, .69][index],
  }));
  const artwork = [branch, ...walkers.map(({sprite}) => sprite), ...hero.querySelectorAll('.labuk-foliage img')];
  const motion = matchMedia('(min-height:500px) and (prefers-reduced-motion:no-preference)');
  const clamp = value => Math.min(1, Math.max(0, value));
  const ease = value => {
    const t = clamp(value);
    return t * t * (3 - 2 * t);
  };

  // Positions along the upper edge of the branch in the background artwork.
  const branchTop = [[0, .400], [.16, .355], [.28, .330], [.33, .315], [.37, .367], [.48, .418], [.60, .475], [.70, .530], [.79, .587], [.89, .666], [1, .764]];
  const frameCounts = [6, 6, 6];
  let frame = 0;
  let progress = 0;

  function topAt(x) {
    const point = clamp(x);
    const right = branchTop.findIndex(([u]) => u >= point);
    if (right === 0) return branchTop[0][1];
    const [fromX,fromY] = branchTop[right - 1];
    const [toX,toY] = branchTop[right];
    return fromY + (toY - fromY) * (point - fromX) / (toX - fromX);
  }

  function positionTroop(walk, animated) {
    const width = crossing.clientWidth;
    const height = crossing.clientHeight;
    if (!width || !height || !branch.naturalWidth) return;

    const fit = Math.max(width / branch.naturalWidth, height / branch.naturalHeight);
    const imageWidth = branch.naturalWidth * fit;
    const imageHeight = branch.naturalHeight * fit;
    const [male,female,young] = walkers.map(({element}) => element.offsetWidth);
    const spread = [0, male * .77, male * .77 + female * .81];
    const leftEdge = male * .46;
    const rightEdge = spread[2] + young * .63;
    const start = Math.min(.80 * imageWidth, imageWidth - rightEdge - 9);
    const end = Math.max(.13 * imageWidth, leftEdge + 9);
    const distance = start - end;
    const lead = start - walk * distance;
    const room = Math.max(0, width - leftEdge - rightEdge);
    const screenLead = leftEdge + room * (.94 - .86 * walk);
    const camera = Math.max(0, Math.min(imageWidth - width, lead - screenLead));
    const groupY = topAt((lead + spread[2] * .5) / imageWidth);
    const desiredTop = height * .53 - groupY * imageHeight;
    const verticalOffset = Math.max(height - imageHeight, Math.min(0, desiredTop));

    panorama.style.setProperty('--panorama-width', `${imageWidth}px`);
    panorama.style.setProperty('--panorama-height', `${imageHeight}px`);
    panorama.style.setProperty('--panorama-left', `${-camera}px`);
    panorama.style.setProperty('--panorama-top', `${verticalOffset}px`);

    walkers.forEach(({element,phase}, index) => {
      const x = lead + spread[index];
      const u = x / imageWidth;
      const sample = .028;
      const slope = (topAt(u + sample) - topAt(u - sample)) * imageHeight / (2 * sample * imageWidth);
      const angle = Math.atan(slope) * 180 / Math.PI;
      const count = frameCounts[index];
      const stride = [male,female,young][index] * .42;
      const cycle = animated ? (walk * distance / stride + phase) % 1 : phase;
      const pose = Math.floor(cycle * count);
      element.style.setProperty('--walker-x', `${x}px`);
      element.style.setProperty('--walker-y', `${topAt(u) * imageHeight}px`);
      element.style.setProperty('--branch-angle', `${angle}deg`);
      element.style.setProperty('--frame-count', count);
      element.style.setProperty('--frame-offset', `${-pose * 100 / count}%`);
    });
  }

  function draw(t) {
    const inCover = ease((t - .03) / .28);
    const outCover = ease((t - .39) / .23);
    const properties = {
      '--portrait-lift': `${-inCover * 72}px`,
      '--intro-opacity': 1 - ease((t - .09) / .23),
      '--crossing-opacity': ease((t - .31) / .08),
      '--canopy-shade': .94 * ease((t - .20) / .12) * (1 - ease((t - .39) / .16)),
      '--leaves-right': `${(1 - inCover) * 106 + outCover * 25}%`,
      '--leaves-down': `${(1 - inCover) * 75 + outCover * 104}%`,
      '--leaves-left': `${-(1 - inCover) * 106 - outCover * 34}%`,
      '--leaves-up': `${-(1 - inCover) * 75 - outCover * 104}%`,
    };

    for (const [name,value] of Object.entries(properties)) hero.style.setProperty(name, value);
    hero.classList.toggle('labuk-ending', t > .31);
    positionTroop(clamp((t - .43) / .55), true);
  }

  function canAnimate() {
    return motion.matches && artwork.every(image => image.naturalWidth > 0);
  }

  function scrollProgress() {
    return clamp(-hero.getBoundingClientRect().top / Math.max(1, hero.offsetHeight - scene.offsetHeight));
  }

  function update() {
    frame = 0;
    if (!canAnimate()) return;
    const target = scrollProgress();
    const delta = target - progress;
    progress = Math.abs(delta) < .001 ? target : progress + delta * .21;
    draw(progress);
    if (progress !== target) schedule();
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function reset() {
    hero.classList.remove('labuk-ending');
    hero.removeAttribute('style');
    if (!canAnimate()) {
      positionTroop(.50, false);
      return;
    }
    progress = scrollProgress();
    draw(progress);
  }

  function fallback() {
    hero.classList.add('labuk-fallback');
    reset();
  }

  artwork.forEach(image => {
    image.addEventListener('load', reset, {once:true});
    image.addEventListener('error', fallback, {once:true});
    if (image.complete && !image.naturalWidth) fallback();
  });
  motion.addEventListener('change', reset);
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', reset, {passive:true});
  window.addEventListener('pageshow', reset);
  reset();
})();
