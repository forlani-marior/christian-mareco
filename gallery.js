(() => {
  'use strict';
  const dialog = document.querySelector('#gallery-dialog');
  const image = document.querySelector('#gallery-full-image');
  const caption = document.querySelector('#gallery-caption');
  if (!dialog || !('showModal' in dialog)) return;
  const photos = [...document.querySelectorAll('.gallery-open')];
  const position = document.querySelector('#gallery-position');
  let current = 0;
  const showPhoto = index => {
    current = (index + photos.length) % photos.length;
    const button = photos[current];
    image.src = button.dataset.gallerySrc;
    image.alt = button.querySelector('img').alt;
    caption.textContent = button.dataset.galleryCaption;
    position.textContent = `${current + 1} de ${photos.length}`;
  };
  photos.forEach((button, index) => {
    button.addEventListener('click', () => {
      showPhoto(index);
      document.body.classList.add('gallery-is-open');
      dialog.showModal();
    });
  });
  dialog.querySelector('.gallery-prev').addEventListener('click', () => showPhoto(current - 1));
  dialog.querySelector('.gallery-next').addEventListener('click', () => showPhoto(current + 1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  dialog.querySelector('.gallery-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { document.body.classList.remove('gallery-is-open'); image.removeAttribute('src'); });
  document.querySelectorAll('.film-player video').forEach(video => {
    const button = video.closest('.film-player').querySelector('.film-play');
    button.addEventListener('click', () => {
      video.play().catch(() => { button.hidden = false; });
    });
    video.addEventListener('play', () => { button.hidden = true; });
    video.addEventListener('pause', () => { button.hidden = false; });
    video.addEventListener('ended', () => { button.hidden = false; });
    video.addEventListener('play', () => document.querySelectorAll('.film-player video').forEach(other => { if (other !== video) other.pause(); }));
  });
})();
