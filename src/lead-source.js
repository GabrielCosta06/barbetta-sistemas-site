(() => {
  const campaigns = new Map([
    ['prospeccao', 'Prospecção'],
    ['indicacao', 'Indicação'],
    ['parceiro', 'Parceiro'],
    ['evento', 'Evento'],
    ['instagram', 'Instagram'],
    ['google-perfil', 'Perfil da Empresa no Google'],
    ['meta-anuncio', 'Anúncio Meta'],
  ]);
  const storageKey = 'barbetta-lead-source';
  const requestedSource = new URLSearchParams(location.search).get('origem');
  let source = campaigns.has(requestedSource) ? requestedSource : null;

  try {
    if (source) sessionStorage.setItem(storageKey, source);
    else source = sessionStorage.getItem(storageKey);
  } catch {
    // A campanha da página ainda funciona sem acesso ao armazenamento.
  }

  const label = campaigns.get(source);
  if (!label) return;
  const prefix = `Origem: ${label}\n\n`;

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="https://wa.me/"]');
    if (!link) return;
    const url = new URL(link.href);
    const message = url.searchParams.get('text');
    if (!message || message.startsWith(prefix)) return;
    url.searchParams.set('text', prefix + message);
    link.href = url.href;
  }, { capture: true });
})();
