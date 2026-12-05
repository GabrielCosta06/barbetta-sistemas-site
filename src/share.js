for (const control of document.querySelectorAll('[data-share-control]')) {
  const button = control.querySelector('[data-share-copy]');
  const link = control.querySelector('[data-share-url]');
  const status = control.querySelector('[data-share-status]');
  const fallback = control.querySelector('[data-share-fallback]');
  const label = fallback.closest('label');

  button.hidden = false;
  button.addEventListener('click', async () => {
    const url = link.href;
    try {
      await navigator.clipboard.writeText(url);
      status.textContent = 'Link copiado.';
      label.hidden = true;
    } catch {
      fallback.value = url;
      label.hidden = false;
      fallback.focus();
      fallback.select();
      status.textContent = 'Selecione e copie o link para compartilhar.';
    }
  });
}
