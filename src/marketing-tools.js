const brandTool = document.querySelector('[data-brand-tool]');

if (brandTool) {
  const picker = brandTool.querySelector('[data-preview-model]');
  const nameInput = brandTool.querySelector('[data-preview-input]');
  const colorInput = brandTool.querySelector('[data-preview-color]');
  const screen = brandTool.querySelector('[data-preview-screen]');
  const deviceButtons = brandTool.querySelectorAll('[data-device]');
  const shareLink = brandTool.querySelector('[data-share-url]');
  const contact = brandTool.querySelector('[data-preview-contact]');
  const shareBase = location.protocol === 'file:' ? new URL(shareLink.href) : new URL('./', location.href);
  shareBase.search = '';
  const params = new URLSearchParams(location.search);
  const templates = new Map(Array.from(brandTool.querySelectorAll('[data-preview-template]'), template => [
    template.dataset.previewTemplate, template,
  ]));
  const validColor = /^#[0-9a-f]{6}$/i;
  let sample;

  function showModel() {
    screen.replaceChildren(templates.get(picker.value).content.cloneNode(true));
    sample = screen.querySelector('[data-brand-sample]');
    colorInput.value = sample.dataset.brandDefault;
  }

  function setDevice(device) {
    screen.dataset.previewScreen = device;
    for (const button of deviceButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.device === device));
    }
  }

  function updatePreview() {
    const name = nameInput.value.trim();
    const selection = picker.selectedOptions[0].textContent.split(' · ')[0];
    const color = colorInput.value;
    const channels = color.slice(1).match(/../g).map(hex => {
      const value = Number.parseInt(hex, 16) / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    const brightness = channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722;

    sample.querySelector('[data-preview-name]').textContent = name || selection;
    sample.style.setProperty('--preview-accent', color);
    sample.style.setProperty('--preview-contrast', brightness > .179 ? '#131119' : '#fff');

    const url = new URL(shareBase);
    url.searchParams.set('modelo', picker.value);
    if (name) url.searchParams.set('marca', name);
    url.searchParams.set('cor', color);
    if (screen.dataset.previewScreen === 'mobile') url.searchParams.set('tela', 'celular');
    shareLink.href = url.href;

    const message = new URL(contact.href);
    message.searchParams.set('text', `Olá, Barbetta Sites! Testei o modelo ${selection}${name ? ` com a marca ${name}` : ''} e a cor ${color}. Quero conversar sobre esta prévia.`);
    contact.href = message.href;
  }

  if (templates.has(params.get('modelo'))) picker.value = params.get('modelo');
  nameInput.value = (params.get('marca') || '').slice(0, 60);
  showModel();
  if (validColor.test(params.get('cor') || '')) colorInput.value = params.get('cor');
  setDevice(params.get('tela') === 'celular' ? 'mobile' : 'desktop');
  updatePreview();

  picker.addEventListener('change', () => {
    showModel();
    updatePreview();
  });
  nameInput.addEventListener('input', updatePreview);
  colorInput.addEventListener('input', updatePreview);
  for (const button of deviceButtons) {
    button.addEventListener('click', () => {
      setDevice(button.dataset.device);
      updatePreview();
    });
  }
}

const comparisonTool = document.querySelector('[data-model-comparison]');

if (comparisonTool) {
  const pickers = Array.from(comparisonTool.querySelectorAll('[data-compare-select]'));
  const panels = comparisonTool.querySelectorAll('[data-compare-panel]');
  const templates = new Map(Array.from(comparisonTool.querySelectorAll('[data-compare-template]'), template => [
    template.dataset.compareTemplate, template,
  ]));
  const params = new URLSearchParams(location.search);
  const first = params.get('a');
  const second = params.get('b');

  if (templates.has(first)) pickers[0].value = first;
  if (templates.has(second) && second !== pickers[0].value) pickers[1].value = second;
  if (pickers[0].value === pickers[1].value) {
    pickers[1].value = Array.from(templates.keys()).find(id => id !== pickers[0].value);
  }

  function updateComparison() {
    pickers.forEach((picker, index) => {
      for (const option of picker.options) option.disabled = option.value === pickers[1 - index].value;
      panels[index].replaceChildren(templates.get(picker.value).content.cloneNode(true));
    });
  }

  for (const picker of pickers) picker.addEventListener('change', updateComparison);
  updateComparison();
}
