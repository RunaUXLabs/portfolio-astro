const dialog = document.querySelector('.lesson-image-dialog');
const enlarged = dialog.querySelector('img');
let sourceImage;
function openImage(image) {
  sourceImage = image;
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
