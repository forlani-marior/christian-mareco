(() => {
  'use strict';
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#navegacion');
  const closeMenu = () => { toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Abrir menú'); nav.classList.remove('is-open'); };
  toggle.addEventListener('click', () => { const open = toggle.getAttribute('aria-expanded') !== 'true'; toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú'); nav.classList.toggle('is-open', open); });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { closeMenu(); toggle.focus(); } });
  document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });
  document.querySelector('#year').textContent = String(new Date().getFullYear());
  document.querySelector('#consult-form').addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('nombre') || '').trim();
    const zone = String(data.get('zona') || '').trim();
    const service = String(data.get('servicio') || '').trim();
    if (!name || !zone || !service) return;
    const detail = String(data.get('detalle') || '').trim();
    const text = `Hola Christian, soy ${name}.\nEstoy en ${zone}.\nQuiero consultar por: ${service}.${detail ? `\n${detail}` : ''}`;
    window.location.assign(`https://wa.me/5492267441673?text=${encodeURIComponent(text)}`);
  });
  if ('IntersectionObserver' in window) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!reduceMotion.matches) {
      const targets = document.querySelectorAll('.reveal');
      const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.remove('is-pending'); observer.unobserve(entry.target); } }), { rootMargin: '0px 0px -35px 0px', threshold: 0.06 });
      targets.forEach(target => { target.classList.add('is-pending'); observer.observe(target); });
      document.documentElement.classList.add('motion-ready');
      const image = document.querySelector('.hero-media img');
      const hero = document.querySelector('.hero');
      let active = true, queued = false;
      new IntersectionObserver(entries => { active = entries[0].isIntersecting; }, { threshold: 0 }).observe(hero);
      const update = () => { if (active && !reduceMotion.matches) image.style.transform = `translateY(${Math.min(window.scrollY * 0.14, 100)}px) scale(1.04)`; queued = false; };
      window.addEventListener('scroll', () => { if (active && !queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
      reduceMotion.addEventListener('change', () => { if (reduceMotion.matches) { targets.forEach(target => target.classList.remove('is-pending')); image.style.transform = ''; observer.disconnect(); } });
    }
    const floating = document.querySelector('.floating-wa');
    new IntersectionObserver(entries => floating.classList.toggle('is-hidden', entries[0].isIntersecting), { threshold: 0.15 }).observe(document.querySelector('#consulta'));
  }
})();
