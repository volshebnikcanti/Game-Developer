document.querySelectorAll('[data-gallery]').forEach((gallery) => {
  const slides = Array.from(gallery.querySelectorAll('[data-gallery-slide]'));
  const thumbs = Array.from(gallery.querySelectorAll('[data-gallery-index]'));
  const counter = gallery.querySelector('[data-gallery-count]');
  const stage = gallery.querySelector('[data-gallery-stage]');
  let current = 0;
  const show = (requested) => {
    current = (requested + slides.length) % slides.length;
    slides.forEach((slide, index) => { slide.hidden = index !== current; });
    thumbs.forEach((thumb, index) => { thumb.setAttribute('aria-current', String(index === current)); });
    counter.textContent = `${current + 1} / ${slides.length}`;
    thumbs[current].scrollIntoView({block: 'nearest', inline: 'nearest'});
  };
  gallery.querySelector('[data-gallery-controls]').hidden = false;
  gallery.querySelector('[data-gallery-thumbnails]').hidden = false;
  gallery.querySelector('[data-gallery-prev]').addEventListener('click', () => show(current - 1));
  gallery.querySelector('[data-gallery-next]').addEventListener('click', () => show(current + 1));
  thumbs.forEach((thumb) => thumb.addEventListener('click', () => show(Number(thumb.dataset.galleryIndex))));
  gallery.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  let touch = null;
  stage.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse') return;
    touch = {x: event.clientX, y: event.clientY};
  });
  stage.addEventListener('pointerup', (event) => {
    if (!touch) return;
    const dx = event.clientX - touch.x;
    const dy = event.clientY - touch.y;
    touch = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(current + (dx < 0 ? 1 : -1));
  });
  stage.addEventListener('pointercancel', () => { touch = null; });
});
