(() => {
  'use strict';
  const hero = document.querySelector('.hero');
  const slides = [...document.querySelectorAll('.hero-slide')];
  if (!hero || slides.length < 2) return;
  const counter = hero.querySelector('.hero-slide-count');
  const pause = hero.querySelector('.hero-carousel-pause');
  let current = 0, timer, paused = false, hovering = false, visible = true;
  const load = index => {
    const picture = slides[index];
    picture.querySelectorAll('source[data-srcset]').forEach(source => {
      source.srcset = source.dataset.srcset;
      delete source.dataset.srcset;
    });
    const image = picture.querySelector('img');
    if (image.dataset.src) {
      image.src = image.dataset.src;
      image.srcset = image.dataset.srcset;
      delete image.dataset.src;
      delete image.dataset.srcset;
    }
    return image;
  };
  let request = 0;
  const show = async index => {
    const next = (index + slides.length) % slides.length;
    const token = ++request;
    const image = load(next);
    try { await image.decode(); } catch { return; }
    if (token !== request) return;
    slides[current].classList.remove('is-active');
    slides[current].setAttribute('aria-hidden', 'true');
    current = next;
    slides[current].classList.add('is-active');
    slides[current].setAttribute('aria-hidden', 'false');
    counter.textContent = `${current + 1} / ${slides.length}`;
    hero.dataset.slide = String(current + 1);
    load((current + 1) % slides.length);
  };
  const stop = () => { clearInterval(timer); };
  const start = () => {
    stop();
    if (!paused && !hovering && visible && !document.hidden) {
      timer = setInterval(() => {
        if (!document.querySelector('.immersion')) show(current + 1);
      }, 5500);
    }
  };
  hero.querySelector('.hero-prev').addEventListener('click', () => { show(current - 1); start(); });
  hero.querySelector('.hero-next').addEventListener('click', () => { show(current + 1); start(); });
  pause.addEventListener('click', () => {
    paused = !paused;
    pause.setAttribute('aria-label', paused ? 'Reanudar carrusel' : 'Pausar carrusel');
    pause.setAttribute('aria-pressed', String(paused));
    start();
  });
  hero.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { hovering = true; stop(); } });
  hero.addEventListener('pointerleave', () => { hovering = false; start(); });
  hero.addEventListener('focusin', stop);
  hero.addEventListener('focusout', event => { if (!hero.contains(event.relatedTarget)) start(); });
  document.addEventListener('visibilitychange', start);
  if ('IntersectionObserver' in window) new IntersectionObserver(entries => { visible = entries[0].isIntersecting; start(); }, { threshold: .15 }).observe(hero);
  const preloadNext = () => load(1);
  if ('requestIdleCallback' in window) requestIdleCallback(preloadNext, { timeout: 3000 });
  else setTimeout(preloadNext, 2000);
  hero.dataset.slide = '1';
  start();
})();
