import { cp, mkdir, writeFile } from 'node:fs/promises';
import { models } from './modelos.mjs';

const output = new URL('../dist/', import.meta.url);
const source = new URL('../src/', import.meta.url);
const categories = ['Todos', ...new Set(models.map(model => model.category))];
const brand = '<a class="brand" href="#inicio" aria-label="Barbetta Sites, início"><span class="brand-mark" aria-hidden="true">B</span>Barbetta Sites</a>';

function page({ title, description, body, root = '', className = '', script }) {
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#090c17">
  <title>${title}</title>
  <link rel="icon" href="${root}assets/marca.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${root}${className === 'demo' ? 'demo.css' : 'site.css'}">
  <script src="${root}${script}" defer></script>
</head>
<body class="${className}">
${body}
</body>
</html>`;
}

function heroArtwork() {
  return `<div class="hero-art" aria-hidden="true">
    <span class="spark">✦</span>
    <div class="browser browser-main">
      <div class="browser-bar"><i></i><i></i><i></i></div>
      <div class="browser-scene">
        <img src="assets/vertice.jpg" alt="" width="768" height="341" fetchpriority="high">
        <div class="mock-header"><i></i><span><i></i><i></i><i></i></span></div>
        <div class="mock-lines"><i></i><i></i><i></i></div>
      </div>
    </div>
    <div class="browser browser-small">
      <div class="browser-bar"><i></i><i></i><i></i></div>
      <div class="browser-scene">
        <div class="mock-header"><i></i><span><i></i><i></i><i></i></span></div>
        <div class="mock-lines"><i></i><i></i><i></i></div>
        <img src="assets/concreto.jpg" alt="" width="768" height="342">
      </div>
    </div>
  </div>`;
}

function projectArtwork() {
  return `<div class="custom-art" aria-hidden="true">
    <div class="wire-window"></div>
    <div class="wire-window"></div>
    <div class="wire-window">
      <div class="wire-bar"><i></i><i></i><i></i></div>
      <div class="wire-grid"><span></span><span></span><span></span></div>
    </div>
  </div>`;
}

function modelCard(model) {
  return `<article class="model-card" data-category="${model.category}">
    <a class="card-link" href="modelos/${model.id}/index.html" aria-label="Ver demonstração de ${model.brand}">
      <div class="card-preview theme-${model.theme}" aria-hidden="true">
        <div class="mini-nav"><strong>${model.brand}</strong><span>${model.nav} &nbsp;&nbsp; ${model.aboutNav}</span></div>
        <div class="mini-hero">
          <img src="assets/${model.image}" alt="" width="768" height="341" loading="lazy">
          <div class="mini-copy"><span>${model.title}</span><small>${model.call}</small></div>
        </div>
      </div>
      <div class="card-caption">
        <div><p>${model.category}</p><h3>${model.brand}</h3></div>
        <span class="card-action">Ver demonstração</span>
      </div>
    </a>
  </article>`;
}

function homepage() {
  return page({
    title: 'Barbetta Sites | Sites profissionais para empresas',
    description: 'Conheça cinco modelos de sites para empresas ou comece um projeto 100% personalizado com a Barbetta Sites.',
    script: 'site.js',
    body: `
<a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
<header class="site-header" id="inicio">
  <div class="wrap header-layout">
    ${brand}
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav class="site-nav" id="site-nav" aria-label="Navegação principal">
      <a href="#inicio" aria-current="location">Início</a>
      <a href="#modelos">Modelos</a>
      <a href="#sob-medida">Sob medida</a>
    </nav>
    <a class="button button-outline header-action" href="#orcamento">Pedir orçamento</a>
  </div>
</header>
<main id="conteudo">
  <section class="hero wrap" aria-labelledby="hero-title">
    <div class="hero-copy">
      <h1 id="hero-title">Seu negócio<br class="hero-break"> merece um site<br class="hero-break"> <em>à altura.</em></h1>
      <p>Sites profissionais para empresas de todos os tamanhos. Escolha um modelo ou crie seu site sob medida.</p>
      <div class="actions">
        <a class="button button-primary" href="#modelos">Explorar modelos</a>
        <a class="button button-outline" href="#sob-medida">Criar do zero</a>
      </div>
    </div>
    ${heroArtwork()}
  </section>
  <section class="catalog" id="modelos" aria-labelledby="catalog-title">
    <div class="wrap">
      <div class="section-intro">
        <h2 id="catalog-title">Encontre seu ponto de partida.</h2>
        <p>Explore cinco demonstrações e escolha um modelo para adaptar à sua marca, ao seu conteúdo e ao seu negócio.</p>
      </div>
      <div class="filters" role="group" aria-label="Filtrar modelos por categoria">
        ${categories.map((category, index) => `<button class="filter" type="button" aria-pressed="${index === 0}" data-filter="${category}">${category}</button>`).join('')}
      </div>
      <p class="visually-hidden" id="filter-status" role="status"></p>
      <div class="model-grid">${models.map(modelCard).join('')}</div>
    </div>
  </section>
  <section class="custom" id="sob-medida" aria-labelledby="custom-title">
    <div class="wrap custom-layout">
      <div class="custom-copy">
        <h2 id="custom-title">Seu site, <em>do zero.</em></h2>
        <p>Um projeto 100% personalizado para a sua empresa. Definimos juntos o que o site precisa fazer e desenhamos cada página para a sua marca.</p>
        <ul class="deliverables">
          <li>Estrutura e conteúdo</li>
          <li>Design para a sua marca</li>
          <li>Desenvolvimento responsivo</li>
        </ul>
        <a class="button button-primary" href="#orcamento" data-project="sob-medida">Começar meu projeto</a>
      </div>
      ${projectArtwork()}
    </div>
  </section>
  <section class="contact" id="orcamento" aria-labelledby="contact-title">
    <div class="wrap contact-layout">
      <div class="section-intro">
        <h2 id="contact-title">Vamos criar <em>seu site?</em></h2>
        <p>Conte o que a sua empresa precisa. Você poderá baixar o briefing preenchido para compartilhar ao pedir um orçamento.</p>
      </div>
      <form class="brief-form" id="brief-form">
        <div class="form-fields">
          <label>Nome<input name="nome" autocomplete="name" placeholder="Seu nome" required maxlength="100"></label>
          <label>Empresa<input name="empresa" autocomplete="organization" placeholder="Nome da empresa" required maxlength="120"></label>
          <label>E-mail<input name="email" type="email" autocomplete="email" placeholder="nome@empresa.com" required maxlength="160"></label>
          <label>Tipo de projeto<select name="tipo" required>
            <option value="">Selecione uma opção</option>
            <option value="modelo">Personalizar um modelo</option>
            <option value="sob-medida">Criar um site do zero</option>
            <option value="indefinido">Ainda estou decidindo</option>
          </select></label>
          <label class="full-width" id="model-field" hidden>Modelo<select name="modelo" disabled>
            <option value="">Selecione um modelo</option>
            ${models.map(model => `<option value="${model.id}">${model.brand} · ${model.category}</option>`).join('')}
          </select></label>
          <label class="full-width">Conte sobre seu projeto<textarea name="projeto" rows="4" placeholder="Descreva seu negócio e o que você espera do site." required maxlength="3000"></textarea></label>
        </div>
        <button class="button button-primary" type="submit">Baixar briefing</button>
        <p class="form-status" id="brief-status" role="status"></p>
      </form>
    </div>
  </section>
</main>
<footer class="site-footer">
  <div class="wrap footer-layout">
    ${brand}
    <p>Sites profissionais para empresas.</p>
    <nav aria-label="Navegação do rodapé"><a href="#modelos">Modelos</a><a href="#sob-medida">Sob medida</a><a href="#orcamento">Orçamento</a></nav>
  </div>
</footer>`,
  });
}

function demoPage(model) {
  const catalog = '../../index.html';
  const quote = `${catalog}?modelo=${model.id}#orcamento`;
  return page({
    title: `${model.brand} | Demonstração Barbetta Sites`,
    description: `Demonstração de site para ${model.category.toLowerCase()} desenvolvida pela Barbetta Sites.`,
    script: 'demo.js',
    root: '../../',
    className: 'demo',
    body: `
<a class="demo-skip" href="#conteudo">Ir para o conteúdo</a>
<div class="sample-bar">
  <div class="container sample-layout">
    <a href="${catalog}#modelos">Voltar aos modelos</a>
    <span>Demonstração Barbetta Sites</span>
    <a class="sample-cta" href="${quote}">Quero este modelo</a>
  </div>
</div>
<div class="theme theme-${model.theme}">
  <header class="demo-header" id="inicio">
    <div class="container demo-nav">
      <a class="demo-brand" href="#inicio">${model.brand}</a>
      <nav aria-label="Navegação da demonstração"><a href="#explorar">${model.nav}</a><a href="#sobre">${model.aboutNav}</a></nav>
      <a class="demo-button compact" href="#simular">${model.action}</a>
    </div>
  </header>
  <main id="conteudo">
    <section class="demo-hero" aria-labelledby="demo-title">
      <div class="container demo-hero-layout">
        <div class="demo-hero-copy">
          <h1 id="demo-title">${model.title}</h1>
          <p>${model.intro}</p>
          <a class="demo-button" href="#explorar">${model.call}</a>
        </div>
        <img class="demo-hero-image" src="../../assets/${model.image}" alt="${model.alt}" width="768" height="341" fetchpriority="high">
      </div>
    </section>
    <section class="demo-content" id="explorar">
      <div class="container">
        <h2>${model.section}</h2>
        <p class="section-description">${model.sectionIntro}</p>
        <div class="feature-grid${model.items.length === 2 ? ' two-items' : ''}">
          ${model.items.map(([title, description, tag, photo, alt]) => `<article class="feature">
            ${photo ? `<img src="../../assets/${photo}" alt="${alt}" width="768" height="341" loading="lazy">` : ''}
            <div class="feature-copy"><h3>${title}</h3><p>${description}</p>${tag ? `<strong>${tag}</strong>` : ''}</div>
          </article>`).join('')}
        </div>
      </div>
    </section>
    <section class="demo-about" id="sobre">
      <div class="container"><h2>${model.about}</h2><p>${model.aboutCopy}</p></div>
    </section>
    <section class="demo-contact" id="simular" aria-labelledby="demo-contact-title">
      <div class="container demo-contact-layout">
        <div><h2 id="demo-contact-title">${model.action}</h2><p>Este formulário faz parte da demonstração. Use dados fictícios para testar.</p></div>
        <form class="demo-form" data-confirmation="${model.confirmation}">
          <label>Nome fictício<input name="nome" placeholder="Ex.: Ana" required maxlength="80"></label>
          <label>${model.field}<select name="opcao" required><option value="">Selecione uma opção</option>${model.options.map(option => `<option>${option}</option>`).join('')}</select></label>
          <button class="demo-button" type="submit">Concluir simulação</button>
          <p id="demo-status" role="status"></p>
        </form>
      </div>
    </section>
  </main>
  <footer class="demo-footer"><div class="container"><span>${model.brand} · Marca fictícia</span><a href="${quote}">Adaptar este modelo para minha empresa</a></div></footer>
</div>`,
  });
}

await mkdir(output, { recursive: true });
await cp(source, output, { recursive: true });
await writeFile(new URL('index.html', output), homepage());
await Promise.all(models.map(async model => {
  const route = new URL(`modelos/${model.id}/`, output);
  await mkdir(route, { recursive: true });
  await writeFile(new URL('index.html', route), demoPage(model));
}));
console.log(`Site gerado em dist/ com ${models.length} demonstrações.`);
