// Copy buttons next to the commands in "Next steps".
document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-copy]');
  if (!button || !navigator.clipboard) return;

  navigator.clipboard.writeText(button.dataset.copy).then(() => {
    button.textContent = 'Copied';
    clearTimeout(button.copyTimer);
    button.copyTimer = setTimeout(() => { button.textContent = 'Copy'; }, 1500);
  });
});
