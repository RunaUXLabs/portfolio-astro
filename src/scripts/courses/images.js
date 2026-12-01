const dialog = document.querySelector('.lesson-image-dialog');
const enlarged = dialog.querySelector('img');
let sourceImage;
function openImage(image) {
  sourceImage = image;
  enlarged.style.width = image.naturalWidth ? `${image.naturalWidth * 1.15}px` : 'auto';
  enlarged.src = image.currentSrc || image.src;
  enlarged.alt = image.alt;
  dialog.querySelector('h2').textContent = image.alt || '교안 이미지 확대';
  dialog.showModal();
}
requestAnimationFrame(() => {
  document.querySelectorAll('.slide img').forEach(image => {
    if (image.closest('a')) return;
    image.tabIndex = 0;
    image.setAttribute('role', 'button');
    image.setAttribute('aria-label', `${image.alt || '교안 이미지'} · 확대 보기`);
    image.setAttribute('aria-haspopup', 'dialog');
  });
});
document.addEventListener('click', event => {
  const image = event.target.closest('.slide a')?.querySelector('img') || (event.target.matches('.slide img') ? event.target : null);
  if (image) { event.preventDefault(); openImage(image); }
});
document.addEventListener('keydown', event => {
  if (event.target.matches('.slide img') && ['Enter', ' '].includes(event.key)) {
    event.preventDefault(); openImage(event.target);
  }
});
dialog.addEventListener('close', () => sourceImage?.focus());

// A click must begin and end on the backdrop to dismiss the modal.
document.querySelectorAll('dialog').forEach((modal) => {
  const outside = (event) => {
    const rect = modal.getBoundingClientRect();
    return event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  };
  let startedOutside = false;
  modal.addEventListener('pointerdown', (event) => { startedOutside = event.target === modal && outside(event); });
  modal.addEventListener('click', (event) => {
    if (startedOutside && event.target === modal && outside(event)) modal.close();
    startedOutside = false;
  });
});

// Keep smaller captures close to native resolution rather than stretching to panel width.
document.querySelectorAll('#study-notes img').forEach((image) => {
  const sizeImage = () => { if (image.naturalWidth) image.style.width = `${image.naturalWidth * 1.15}px`; };
  if (image.complete) sizeImage();
  else image.addEventListener('load', sizeImage, { once: true });
});
