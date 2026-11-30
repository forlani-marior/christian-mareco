(() => {
  'use strict';
  const intro = document.querySelector('.immersion');
  if (!intro) return;
  const video = intro.querySelector('video');
  const progress = intro.querySelector('progress');
  const percent = intro.querySelector('.immersion-percent');
  const started = performance.now();
  let assets = 0, finished = false, raf;
  const ready = () => { assets += 1; };
  const watchImage = image => {
    if (!image || image.complete) { ready(); return; }
    image.addEventListener('load', ready, { once: true });
    image.addEventListener('error', ready, { once: true });
  };
  watchImage(document.querySelector('.hero-media img'));
  watchImage(intro.querySelector('img'));
  if (video.readyState >= 2) ready();
  else {
    let counted = false;
    const videoReady = () => { if (!counted) { counted = true; ready(); } };
    video.addEventListener('loadeddata', videoReady, { once: true });
    video.addEventListener('error', videoReady, { once: true });
  }
  const finish = () => {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(raf);
    progress.value = 100;
    percent.textContent = '100%';
    intro.classList.add('is-complete');
    setTimeout(() => { video.pause(); intro.remove(); }, 750);
  };
  intro.querySelector('button').addEventListener('click', finish);
  video.muted = true;
  video.play().catch(() => {});
  const tick = now => {
    const elapsed = now - started;
    const value = Math.min(96, Math.round(Math.min(assets / 3, 1) * 65 + Math.min(elapsed / 2900, 1) * 31));
    progress.value = value;
    percent.textContent = `${value}%`;
    if ((elapsed >= 2900 && assets >= 3) || elapsed >= 5500) finish();
    else raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
})();
