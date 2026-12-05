import { goals, models } from './modelos.mjs';
import { clientProjects, sectors, site } from './marketing.mjs';

const palette = {
  terra: '#E5D49A',
  saude: '#365B46',
  vertice: '#EFE5D5',
  nexo: '#ABDAED',
  forma: '#74513B',
};

export const external = 'target="_blank" rel="noopener"';

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

export function shareControl(url, label = 'Copiar link', showLink = true) {
  return `<div class="share-control" data-share-control>
    <button class="button button-outline share-button" type="button" data-share-copy hidden>${label}</button>
    <a class="text-link" href="${escapeHtml(url)}" data-share-url${showLink ? '' : ' hidden'}>Abrir link compartilhável</a>
    <label class="share-fallback" hidden>Link para copiar<input data-share-fallback type="url" readonly></label>
    <p class="share-status" data-share-status role="status"></p>
  </div>`;
}

export function subpageHeader(root, contactLink) {
  return `<a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
    <header class="subpage-header">
      <div class="wrap subpage-nav">
        <a class="brand" href="${root}index.html#inicio"><span class="brand-mark" aria-hidden="true">B</span>Barbetta Sites</a>
        <nav aria-label="Navegação principal">
          <a class="text-link" href="${root}index.html#modelos">Catálogo</a>
          <a class="button button-outline" href="${contactLink}" ${external}>Chamar no WhatsApp</a>
        </nav>
      </div>
    </header>`;
}

function subpageFooter(root) {
  return `<footer class="site-footer">
    <div class="wrap footer-layout">
      <a class="brand" href="${root}index.html#inicio">Barbetta Sites</a>
      <nav aria-label="Navegação do rodapé">
        <a href="${root}index.html#modelos">Modelos</a>
        <a href="${root}index.html#escopos">Escopos</a>
        <a href="${root}index.html#duvidas">Dúvidas</a>
        ${site.email ? `<a href="mailto:${escapeHtml(site.email)}">${escapeHtml(site.email)}</a>` : ''}
      </nav>
    </div>
  </footer>`;
}

export function sectorPage(model, { page, whatsapp, photo }) {
  const sector = sectors[model.id];
  const root = '../../';
  const quote = whatsapp(`Olá, Barbetta Sites! Quero conversar sobre um site para o setor de ${sector.name.toLowerCase()}.`);
  return page({
    title: `${sector.title} | Barbetta Sites`,
    description: sector.description,
    pathname: `/segmentos/${sector.id}/`,
    image: `/assets/share/${model.id}.jpg`,
    root,
    body: `
      ${subpageHeader(root, quote)}
      <main id="conteudo" class="subpage">
        <section class="segment-hero wrap">
          <div>
            <h1>${sector.title}</h1>
            <p>${sector.description}</p>
            <div class="actions">
              <a class="button button-primary" href="${root}modelos/${model.id}/index.html">Abrir demonstração</a>
              <a class="button button-outline" href="${quote}" ${external}>Conversar sobre meu site</a>
            </div>
          </div>
          ${photo(model.image, { root, alt: model.alt, sizes: '(max-width: 760px) 90vw, 43vw', priority: true })}
        </section>
        <section class="wrap segment-details" aria-labelledby="segment-details">
          <h2 id="segment-details">O que seu site pode apresentar</h2>
          <div class="segment-grid">
            ${sector.sections.map(([title, text]) => `<article><h3>${title}</h3><p>${text}</p></article>`).join('')}
          </div>
          <a class="text-link" href="${root}personalizar/index.html?modelo=${model.id}">Testar o modelo com minha marca</a>
        </section>
      </main>
      ${subpageFooter(root)}
    `,
  });
}

function options() {
  return models.map(model => `<option value="${model.id}">${model.brand} · ${model.category}</option>`).join('');
}

function previewArticle(model, photo) {
  return `<article class="brand-preview-site theme-${model.theme}" data-brand-sample="${model.id}" data-brand-default="${palette[model.theme]}">
    <div class="brand-preview-nav"><strong data-preview-name>${model.brand}</strong><span>${model.nav} · ${model.aboutNav}</span></div>
    <div class="brand-preview-hero">
      ${photo(model.image, { root: '../', alt: model.alt, sizes: '(max-width: 760px) 90vw, 48vw' })}
      <div class="brand-preview-copy">
        <h2>${model.title}</h2>
        <p>${model.intro}</p>
        <span>${model.call}</span>
      </div>
    </div>
    <div class="brand-preview-items">
      ${model.items.map(([title]) => `<span>${title}</span>`).join('')}
    </div>
  </article>`;
}

export function previewPage({ page, contactLink, photo }) {
  const first = models[0];
  return page({
    title: 'Prévia com a sua marca | Barbetta Sites',
    description: 'Teste nome e cor da sua empresa em um modelo da Barbetta Sites e compartilhe a prévia.',
    pathname: '/personalizar/',
    noindex: true,
    root: '../',
    script: 'marketing-tools.js',
    sharing: true,
    body: `
      ${subpageHeader('../', contactLink)}
      <main id="conteudo" class="wrap subpage tool-page" data-brand-tool>
        <h1>Experimente sua marca no modelo</h1>
        <p class="tool-intro">Escolha um modelo, teste nome e cor e compartilhe a prévia.</p>
        <div class="brand-tool-grid">
          <div class="tool-controls">
            <label>Modelo<select data-preview-model>${options()}</select></label>
            <label>Nome da empresa<input type="text" maxlength="60" placeholder="Ex.: Minha Empresa" data-preview-input></label>
            <label class="tool-color">Cor da marca <input type="color" value="${palette[first.theme]}" data-preview-color></label>
            <a class="button button-primary" href="${contactLink}" data-preview-contact ${external}>Conversar sobre esta prévia</a>
            ${shareControl('./index.html', 'Copiar link da prévia')}
          </div>
          <div>
            <div class="device-switch" role="group" aria-label="Tamanho da prévia">
              <button type="button" class="filter" data-device="desktop" aria-pressed="true">Desktop</button>
              <button type="button" class="filter" data-device="mobile" aria-pressed="false">Celular</button>
            </div>
            <div class="brand-preview-screen" data-preview-screen="desktop">${previewArticle(first, photo)}</div>
          </div>
        </div>
        ${models.map(model => `<template data-preview-template="${model.id}">${previewArticle(model, photo)}</template>`).join('')}
      </main>
      ${subpageFooter('../')}
    `,
  });
}

function comparisonArticle(model) {
  const goalNames = model.goals.map(id => goals.find(goal => goal.id === id).name);
  return `<article class="compare-model">
    <p class="compare-category">${model.category}</p>
    <h2>${model.brand}</h2>
    <p>${goalNames.join(' · ')}</p>
    <h3>Seções do modelo</h3>
    <ul>${model.scope.sections.map(section => `<li>${section}</li>`).join('')}</ul>
    <h3>O que você pode testar</h3>
    <p>${model.scope.simulation}</p>
    <h3>Integrações sob proposta</h3>
    <p>${model.scope.integrations}</p>
    <div class="actions">
      <a class="button button-primary" href="../modelos/${model.id}/index.html">Abrir demonstração</a>
      <a class="text-link" href="../personalizar/index.html?modelo=${model.id}">Testar com minha marca</a>
    </div>
  </article>`;
}

export function modelsComparisonPage({ page, contactLink }) {
  return page({
    title: 'Comparar modelos de sites | Barbetta Sites',
    description: 'Escolha dois modelos de sites e compare as seções, simulações e integrações possíveis.',
    pathname: '/comparar/',
    root: '../',
    script: 'marketing-tools.js',
    body: `
      ${subpageHeader('../', contactLink)}
      <main id="conteudo" class="wrap subpage tool-page" data-model-comparison>
        <h1>Compare dois modelos</h1>
        <p class="tool-intro">Escolha seus favoritos e veja o que cada um pode oferecer à sua empresa.</p>
        <div class="model-comparison-grid">
          ${['Primeiro modelo', 'Segundo modelo'].map((label, index) => `<div class="model-comparison-column">
            <label>${label}<select data-compare-select>${options().replace(`value="${models[index].id}"`, `value="${models[index].id}" selected`)}</select></label>
            <div data-compare-panel>${comparisonArticle(models[index])}</div>
          </div>`).join('')}
        </div>
        ${models.map(model => `<template data-compare-template="${model.id}">${comparisonArticle(model)}</template>`).join('')}
      </main>
      ${subpageFooter('../')}
    `,
  });
}

export function portfolioPage({ page, contactLink }) {
  return page({
    title: 'Projetos de clientes | Barbetta Sites',
    description: 'Portfólio de projetos de sites da Barbetta Sites e acesso ao catálogo de demonstrações.',
    pathname: '/projetos/',
    noindex: clientProjects.length === 0,
    root: '../',
    body: `
      ${subpageHeader('../', contactLink)}
      <main id="conteudo" class="wrap subpage tool-page">
        <h1>Projetos de clientes</h1>
        ${clientProjects.length ? `<div class="case-grid">${clientProjects.map(project => `<article>
          <h2>${escapeHtml(project.name)}</h2>
          <dl>
            <dt>O pedido</dt><dd>${escapeHtml(project.challenge)}</dd>
            <dt>O que fizemos</dt><dd>${escapeHtml(project.solution)}</dd>
            <dt>O resultado</dt><dd>${escapeHtml(project.outcome)}</dd>
          </dl>
          ${project.url ? `<a class="text-link" href="${escapeHtml(project.url)}" ${external}>Abrir o site</a>` : ''}
        </article>`).join('')}</div>` : `<p class="tool-intro">Este espaço é reservado aos projetos que a Barbetta Sites publicar com autorização dos clientes.</p>
        <a class="button button-primary" href="../index.html#modelos">Explorar as demonstrações</a>`}
      </main>
      ${subpageFooter('../')}
    `,
  });
}
