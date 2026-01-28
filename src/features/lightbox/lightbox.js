export function setupLightbox() {
  const lightbox = document.getElementById('lightbox');
  const imageEl = document.getElementById('lightboxImage');
  const closeBtn = lightbox?.querySelector('.lightbox__close');
  if (!lightbox || !imageEl) return;
  function open(src) {
    imageEl.src = src;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
  }
  function close() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    imageEl.src = '';
  }
  document.querySelectorAll('.gallery__item').forEach(img => {
    img.addEventListener('click', () => {
      const full = img.getAttribute('data-full') || img.getAttribute('src') || '';
      if (full) open(full);
    });
  });
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox || e.target.classList.contains('lightbox__backdrop')) close();
  });
  closeBtn?.addEventListener('click', close);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
  });
}
