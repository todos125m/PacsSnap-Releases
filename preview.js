const shot = document.querySelector('#shot');
const modal = document.querySelector('dialog');
const choices = document.querySelectorAll('[data-theme]');
choices.forEach(button => button.onclick = () => {
  shot.src = 'assets/layout-' + document.documentElement.lang + '-' + button.dataset.theme + '.png';
  choices.forEach(choice => choice.setAttribute('aria-pressed', choice === button));
});
document.querySelectorAll('[data-zoom]').forEach(button => button.onclick = () => {
  if (!modal.showModal) return window.open(shot.src, '_blank', 'noopener');
  modal.querySelector('img').src = shot.src;
  modal.showModal();
});
modal.onclick = () => modal.close();
