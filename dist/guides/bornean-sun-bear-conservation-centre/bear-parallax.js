(() => {
  'use strict';

  const hero = document.querySelector('[data-bear-hero]');
  if (!hero) return;
  const scene = hero.querySelector('.scene');
  const forest = hero.querySelector('.bear-forest');
  const strideFrames = [...hero.querySelectorAll('.bear-stride-frame')];
  const layers = [forest, ...strideFrames, ...hero.querySelectorAll('.bear-foliage img')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const enoughHeight = matchMedia('(min-height: 500px)');
  const clamp = value => Math.min(1, Math.max(0, value));
  const smooth = value => {
    const t = clamp(value);
    return t * t * (3 - 2 * t);
  };

  // Foot positions along the painted trail, in normalized image coordinates.
  const trail = [[.85,.93],[.78,.77],[.67,.63],[.53,.53],[.47,.46]];

  function trailPosition(walk, zoom) {
    const width = scene.clientWidth, height = scene.clientHeight;
    const image = forest;
    const fit = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const imageWidth = image.naturalWidth * fit, imageHeight = image.naturalHeight * fit;
    const leg = walk * (trail.length - 1);
    const i = Math.min(trail.length - 2, Math.floor(leg));
    const fraction = leg - i;
    const [a,b] = [trail[i], trail[i + 1]];
    const x = (a[0] + (b[0] - a[0]) * fraction) * imageWidth;
    const y = (a[1] + (b[1] - a[1]) * fraction) * imageHeight;
    const extraWidth = imageWidth - width;
    const camera = extraWidth > 1 ? clamp((x - width * (.76 - .26 * walk)) / extraWidth) : 0.5;
    const screenX = x - extraWidth * camera;
    const screenY = y - (imageHeight - height) * .59;
    return {
      x: width / 2 + (screenX - width / 2) * zoom,
      y: height / 2 + (screenY - height / 2) * zoom,
      camera,
    };
  }

  let frame = 0;
  let ready = false;
  let progress = 0;
  let activePose = 0;

  function scrollProgress() {
    const distance = Math.max(1, hero.offsetHeight - scene.offsetHeight);
    return clamp(-hero.getBoundingClientRect().top / distance);
  }

  function draw(scroll) {
    // The foreground reaches the portrait first. Switch scenes while it is covered.
    const foliageIn = smooth((scroll - 0.025) / 0.30);
    const foliageOut = smooth((scroll - 0.46) / 0.17);
    const reveal = smooth((scroll - 0.34) / 0.11);
    const walk = clamp((scroll - 0.48) / 0.51);
    const depth = 1 - (1 - walk) ** 1.5;
    const gait = walk * 8;
    const steps = gait * Math.PI * 2;
    const zoom = 1 + 0.10 * depth;
    const {x,y,camera} = trailPosition(depth, zoom);
    const bob = -Math.abs(Math.sin(steps * 2)) * (1 - depth) * 5;
    const fade = smooth((scroll - 0.49) / 0.10) * (1 - smooth((scroll - 0.91) / 0.09));

    const pose = Math.floor(gait * strideFrames.length) % strideFrames.length;
    if (pose !== activePose) {
      strideFrames[activePose].hidden = true;
      strideFrames[pose].hidden = false;
      activePose = pose;
    }

    hero.style.setProperty('--bear-reveal', reveal);
    hero.style.setProperty('--bear-foliage-in', foliageIn);
    hero.style.setProperty('--bear-foliage-out', foliageOut);
    hero.style.setProperty('--bear-cover-opacity', 1 - smooth((scroll - 0.10) / 0.25));
    hero.style.setProperty('--bear-opening-lift', -scroll * 72 + 'px');
    hero.style.setProperty('--bear-forest-zoom', zoom);
    hero.style.setProperty('--bear-forest-x', camera * 100 + '%');
    hero.style.setProperty('--bear-x', x + Math.sin(steps) * (1 - depth) * 3 + 'px');
    hero.style.setProperty('--bear-y', y + 'px');
    hero.style.setProperty('--bear-scale', 0.97 - 0.79 * depth);
    hero.style.setProperty('--bear-bob', bob + 'px');
    hero.style.setProperty('--bear-fade', fade);
    hero.classList.toggle('bear-cover-past', scroll > 0.36);
  }

  function paint() {
    frame = 0;
    if (!hero.classList.contains('bear-parallax')) return;
    const goal = scrollProgress();
    const remaining = goal - progress;
    // Ease wheel and key jumps so consecutive gait poses have time to show.
    progress = Math.abs(remaining) < 0.001 ? goal
      : progress + Math.sign(remaining) * Math.min(Math.abs(remaining) * 0.23, 0.014);
    draw(progress);
    if (progress !== goal) schedule();
  }

  function schedule() {
    if (!frame && hero.classList.contains('bear-parallax')) frame = requestAnimationFrame(paint);
  }

  function sync() {
    const enabled = ready && !reducedMotion.matches && enoughHeight.matches;
    hero.classList.toggle('bear-parallax', enabled);
    if (enabled) {
      progress = scrollProgress();
      draw(progress);
    } else {
      hero.classList.remove('bear-cover-past');
    }
  }

  function checkArtwork() {
    ready = layers.length === 7 && layers.every(image => image.complete && image.naturalWidth);
    sync();
  }

  layers.forEach(image => image.addEventListener('load', checkArtwork, {once:true}));
  reducedMotion.addEventListener('change', sync);
  enoughHeight.addEventListener('change', sync);
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', checkArtwork);
  checkArtwork();
})();
