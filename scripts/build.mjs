import { cp, mkdir, readdir, writeFile } from 'node:fs/promises';
import { goals, models } from './modelos.mjs';
import { clientProjects, inventoryDemo, offers, orderDemo, restaurantOffer, sectors, site } from './marketing.mjs';
import { escapeHtml, external, inventoryDemoPage, modelsComparisonPage, ordersDemoPage, portfolioPage, previewPage, restaurantGuidePage, sectorPage, shareControl } from './paginas.mjs';

const output = new URL('../dist/', import.meta.url);
const source = new URL('../src/', import.meta.url);
const assetNames = new Set(await readdir(new URL('assets/', source)));
const categories = [...new Set(models.map(model => model.category))];
const restaurant = models.find(model => model.id === restaurantOffer.modelId);
const brand = '<a class="brand" href="#inicio" aria-label="Barbetta Sistemas, início"><span class="brand-mark" aria-hidden="true">B</span>Barbetta Sistemas</a>';
const phone = '+55 (19) 99836-8671';
const whatsapp = message => `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
const contactLink = whatsapp('Olá, Barbetta Sistemas! Quero conversar sobre um projeto para a minha empresa.');
const systemLink = whatsapp('Olá, Barbetta Sistemas! Quero um orçamento para um sistema sob medida para a minha empresa.');
const faqLink = whatsapp('Olá, Barbetta Sistemas! Tenho uma dúvida antes de começar um projeto.');
const sectorRequest = whatsapp('Olá, Barbetta Sistemas! Quero sugerir um modelo para o seguinte setor: ');
const chatIcon = `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
  <path d="M26.6 15.7a10.6 10.6 0 0 1-15.4 9.5l-5.7 1.6 1.5-5.6a10.6 10.6 0 1 1 19.6-5.5Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
  <path d="M12.7 10.7c-.3-.7-.6-.7-.9-.7-.8 0-1.5.8-1.7 1.5-.8 2.8 3 7.3 5.8 8.6 1.3.6 3 .9 3.9.1.4-.3.7-1 .7-1.6 0-.2-.1-.4-.5-.6l-2.1-1.1c-.3-.1-.5-.1-.7.2l-.8.9c-.2.2-.4.2-.8 0-1.4-.6-2.6-1.7-3.3-3-.1-.3-.1-.5.1-.7l.6-.7c.2-.3.3-.5.1-.8l-.4-2.1Z" fill="currentColor"/>
</svg>`;

function photo(file, { root = '', alt = '', sizes = '90vw', priority = false, eager = false, className = '', portal = false } = {}) {
  const stem = file.replace(/\.[^.]+$/, '');
  const src = `${root}assets/`;
  const variants = [384, 576, 768].filter(width => assetNames.has(`${stem}-${width}.webp`));
  const responsive = variants.length > 0;
  const srcset = responsive ? ` srcset="${variants.map(width => `${src}${stem}-${width}.webp ${width}w`).join(', ')}" sizes="${sizes}"` : '';
  return `<img src="${src}${responsive ? `${stem}-${variants.at(-1)}.webp` : file}"${srcset} alt="${escapeHtml(alt)}" width="768" height="${stem === 'concreto' ? 342 : 341}"${className ? ` class="${className}"` : ''}${portal ? ' data-portal-image' : ''}${priority ? ' fetchpriority="high"' : eager ? '' : ' loading="lazy"'} decoding="async">`;
}

function page({ title, description, body, root = '', className = '', script, pathname = '/', image = '/assets/share/barbetta.jpg', sharing = false, noindex = false }) {
  const canonical = escapeHtml(new URL(pathname, site.origin).href);
  const cover = escapeHtml(new URL(image, site.origin).href);
  const safeTitle = escapeHtml(title);
  const safeDescription = escapeHtml(description);
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${safeDescription}">
  <meta name="theme-color" content="#090c17">
  <title>${safeTitle}</title>
  <link rel="canonical" href="${canonical}">${noindex ? '\n  <meta name="robots" content="noindex,follow">' : ''}
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:site_name" content="Barbetta Sistemas">
  <meta property="og:title" content="${safeTitle}">
  <meta property="og:description" content="${safeDescription}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${cover}">
  <meta property="og:image:alt" content="${safeTitle}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${root}assets/marca.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${root}${className === 'demo' ? 'demo.css' : 'site.css'}">
  <link rel="stylesheet" href="${root}transitions.css">${sharing ? `\n  <link rel="stylesheet" href="${root}share.css">` : ''}
  <script src="${root}navigation.js" blocking="render"></script>
  ${script ? `<script src="${root}${script}" defer></script>` : ''}${sharing ? `\n  <script src="${root}share.js" defer></script>` : ''}
  <script src="${root}lead-source.js" defer></script>
</head>
<body class="${className}">
${body}
</body>
</html>`;
}

function heroArtwork() {
  return `<div class="hero-art" aria-hidden="true" data-loop>
    <div class="hero-orbit hero-orbit-wide"></div>
    <div class="hero-orbit hero-orbit-tall"></div>
    <div class="hero-light"></div>
    <div class="hero-stage">
    <span class="spark">✦</span>
    <div class="browser browser-main">
      <div class="browser-bar"><i></i><i></i><i></i></div>
      <div class="browser-scene mock-system">
        <small>Exemplo de painel</small>
        <strong>Pedidos do dia</strong>
        <div class="mock-metrics">
          <span><b>12</b>Recebidos</span>
          <span><b>4</b>Em preparo</span>
          <span><b>8</b>Prontos</span>
        </div>
        <div class="mock-order"><span>Pedido 021</span><span>Em preparo</span></div>
        <div class="mock-order"><span>Pedido 020</span><span>Pronto</span></div>
      </div>
    </div>
    <div class="browser browser-small">
      <div class="browser-bar"><i></i><i></i><i></i></div>
      <div class="browser-scene">
        <div class="mock-header"><i></i><span><i></i><i></i><i></i></span></div>
        <div class="mock-lines"><i></i><i></i><i></i></div>
        ${photo('concreto.jpg', { sizes: '190px', eager: true })}
      </div>
    </div>
    </div>
  </div>`;
}

function projectArtwork() {
  return `<div class="custom-art" aria-hidden="true" data-enter data-loop>
    <div class="wire-window"></div>
    <div class="wire-window"></div>
    <div class="wire-window">
      <div class="wire-bar"><i></i><i></i><i></i></div>
      <div class="wire-grid"><span></span><span></span><span></span></div>
    </div>
  </div>`;
}

function modelCard(model) {
  return `<article class="model-card" data-model-id="${model.id}" data-category="${model.category}" data-goals="${model.goals.join(' ')}">
    <a class="card-link" href="modelos/${model.id}/index.html" aria-label="Ver demonstração de ${model.brand}">
      <div class="card-preview theme-${model.theme}" aria-hidden="true">
        <div class="mini-nav"><strong>${model.brand}</strong><span>${model.nav} &nbsp;&nbsp; ${model.aboutNav}</span></div>
        <div class="mini-hero">
          ${photo(model.image, { sizes: '(max-width: 520px) 90vw, (max-width: 1050px) 44vw, 34vw' })}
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

function filterGroup({ group, label, all, options }) {
  const choices = [{ id: 'all', name: all }, ...options];
  return `<div class="filter-row" data-filter-group="${group}" role="group" aria-labelledby="${group}-filter-label">
    <p class="filter-label" id="${group}-filter-label">${label}</p>
    <div class="filters">
      ${choices.map(option => `<button class="filter" type="button" aria-pressed="${option.id === 'all'}" data-filter="${option.id}">${option.name}</button>`).join('')}
    </div>
  </div>`;
}

function identitySample({ brand, title, nav, aboutNav, call, image }, version) {
  return `<div class="identity-sample identity-${version}" aria-hidden="true">
    <div class="identity-nav"><strong>${brand}</strong><span>${nav} &nbsp; ${aboutNav}</span></div>
    <div class="identity-content">
      ${photo(image, { sizes: '(max-width: 760px) 72vw, 37vw' })}
      <div class="identity-copy"><span>${title}</span><small>${call}</small></div>
    </div>
  </div>`;
}

function comparison() {
  const personalized = {
    ...restaurant,
    brand: 'Sal & Lenha',
    title: 'Da lenha à mesa.',
  };
  return `<section class="comparison" id="personalizacao" aria-labelledby="comparison-title">
    <div class="wrap comparison-layout">
      <div class="section-intro" data-enter>
        <h2 id="comparison-title">Um modelo, <em>duas identidades.</em></h2>
        <p id="comparison-help">Arraste o divisor ou use as setas do teclado para ver duas versões do modelo de gastronomia.</p>
        <a class="button button-outline" href="#opcoes">Comparar opções de criação</a>
      </div>
      <figure class="comparison-figure">
        <figcaption class="comparison-labels">
          <span><strong>Antes</strong> ${restaurant.brand}</span>
          <span><strong>Depois</strong> ${personalized.brand}</span>
        </figcaption>
        <div class="comparison-stage" data-comparison>
          ${identitySample(personalized, 'personalized')}
          ${identitySample(restaurant, 'original')}
          <div class="comparison-divider" aria-hidden="true"><span class="comparison-grip"></span></div>
          <input class="comparison-range" type="range" min="0" max="100" value="50"
            aria-label="Comparar modelo original e versão personalizada"
            aria-describedby="comparison-help" hidden>
        </div>
      </figure>
    </div>
  </section>`;
}

function projectOptions() {
  return `<section class="project-options" id="opcoes" aria-labelledby="options-title">
    <div class="wrap">
      <div class="section-intro" data-enter>
        <h2 id="options-title">Modelo ou site sob medida?</h2>
        <p>Escolha o caminho que atende ao que sua empresa precisa publicar.</p>
      </div>
      <div class="choice-grid">
        <article class="choice">
          <h3>Adaptar um modelo</h3>
          <p>Escolha esta opção quando um dos modelos já tem as seções de que você precisa. Adaptamos as cores, as imagens e o conteúdo à sua marca.</p>
          <p class="choice-example"><strong>Exemplo</strong> Um restaurante que quer apresentar o cardápio, os horários e como reservar.</p>
          <a class="button button-outline" href="#modelos">Ver os cinco modelos</a>
        </article>
        <article class="choice">
          <h3>Criar um site do zero</h3>
          <p>Escolha esta opção quando o site pede páginas, navegação ou recursos específicos. A estrutura parte das necessidades da sua empresa.</p>
          <p class="choice-example"><strong>Exemplo</strong> Uma indústria que precisa organizar produtos por linha e receber pedidos de cotação.</p>
          <a class="button button-primary" href="${whatsapp('Olá, Barbetta Sistemas! Quero conversar sobre um site sob medida para a minha empresa.')}" ${external}>Pedir um site sob medida</a>
        </article>
      </div>
      <a class="text-link process-link" href="#escopos">Ver os escopos de referência</a>
    </div>
  </section>`;
}

function referenceOffers() {
  return `<section class="reference-offers" id="escopos" aria-labelledby="offers-title">
    <div class="wrap">
      <div class="section-intro" data-enter>
        <h2 id="offers-title">Escopos de referência</h2>
        <p>Veja o que pode entrar em cada tipo de projeto. Valores e prazos são definidos na proposta.</p>
      </div>
      <div class="offer-grid">
        ${offers.map(offer => `<article class="offer-card">
          <h3>${offer.title}</h3>
          <p>${offer.description}</p>
          <h4>Entregas</h4>
          <ul>${offer.included.map(item => `<li>${item}</li>`).join('')}</ul>
          <h4>Opcionais</h4>
          <ul>${offer.optional.map(item => `<li>${item}</li>`).join('')}</ul>
          <a class="text-link" href="${whatsapp(`Olá, Barbetta Sistemas! Quero uma proposta para o escopo ${offer.title.toLowerCase()}.`)}" ${external}>Pedir proposta de ${offer.title.toLowerCase()}</a>
        </article>`).join('')}
      </div>
    </div>
  </section>`;
}

function processSteps() {
  return `<section class="process" id="como-funciona" aria-labelledby="process-title">
    <div class="wrap">
      <div class="section-intro" data-enter>
        <h2 id="process-title">Como funciona a contratação</h2>
        <p>Da primeira conversa até a entrega do seu projeto.</p>
      </div>
      <ol class="process-steps">
        <li>
          <h3><a href="${contactLink}" ${external}>Conversa no WhatsApp</a></h3>
          <p>Conte o que sua empresa precisa organizar, automatizar ou apresentar aos clientes. Se já usa alguma ferramenta, diga qual.</p>
        </li>
        <li>
          <h3>Proposta</h3>
          <p>Você recebe uma proposta com os recursos, as integrações combinadas, o valor e o prazo.</p>
        </li>
        <li>
          <h3>Criação</h3>
          <p>Com a proposta aprovada, desenvolvemos o projeto e enviamos uma prévia para sua equipe testar antes da entrega.</p>
        </li>
      </ol>
      <a class="text-link process-link" href="#duvidas">Ver dúvidas frequentes</a>
    </div>
  </section>`;
}

function frequentQuestions() {
  const questions = [
    ['Como funciona um piloto?', 'Escolhemos uma rotina para testar com sua equipe e combinamos a entrega, o prazo, o valor e como avaliar o resultado. A proposta pode incluir implantação e treinamento, com suporte contínuo cotado à parte.'],
    ['Vocês integram ferramentas que já usamos?', 'Podemos avaliar a integração com seu sistema de vendas, estoque ou agenda. Na proposta, indicamos quais conexões são viáveis e o que elas exigem.'],
    ['Preciso já ter um domínio?', 'Se você já tem um domínio, podemos usar esse endereço no novo site. Se precisa registrar um, conversamos sobre o nome, a titularidade, o acesso à conta e a renovação antes de fechar.'],
    ['Como funciona a hospedagem?', 'Na proposta, indicamos onde o site ficará hospedado, quem vai administrar o serviço e quais custos e renovações se aplicam. Se você já tem hospedagem, avaliamos se ela atende ao projeto.'],
    ['A manutenção está incluída?', 'A proposta descreve o suporte combinado após a publicação. Manutenção recorrente, backups e atualizações técnicas podem entrar no escopo conforme o projeto.'],
    ['Como faço para atualizar textos e fotos?', 'Se você pretende editar o conteúdo com frequência, podemos prever um painel de edição. A proposta indica quais partes você poderá atualizar e como solicitar outras alterações.'],
    ['O que preciso preparar para começar?', 'Explique a rotina que você quer melhorar, quem participa dela e quais ferramentas usa hoje. Se o projeto for um site, compartilhe o conteúdo e as referências que já tiver.'],
  ];

  return `<section class="faq" id="duvidas" aria-labelledby="faq-title">
    <div class="wrap faq-layout">
      <div class="section-intro" data-enter>
        <h2 id="faq-title">Dúvidas antes de começar</h2>
        <a class="text-link faq-contact" href="${faqLink}" ${external}>Tirar uma dúvida no WhatsApp</a>
      </div>
      <div class="faq-list">
        ${questions.map(([question, answer]) => `<details class="faq-item">
          <summary>${question}</summary>
          <p>${answer}</p>
        </details>`).join('')}
      </div>
    </div>
  </section>`;
}

function homepage() {
  return page({
    title: 'Barbetta Sistemas | Sistemas sob medida para empresas',
    description: 'Desenvolvimento de sistemas para varejo, restaurantes e outros negócios. Organize pedidos, estoque, agendamentos e rotinas. Também criamos sites e catálogos.',
    script: 'site.js',
    body: `
<a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
<header class="site-header" id="inicio">
  <div class="wrap header-layout">
    ${brand}
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav class="site-nav" id="site-nav" aria-label="Navegação principal">
      <a href="#inicio" aria-current="location">Início</a>
      <a href="#sob-medida">Sistemas</a>
      <a href="#modelos">Modelos de sites</a>
      <a href="#como-funciona">Como funciona</a>
    </nav>
    <a class="button button-outline header-action" href="${contactLink}" ${external}>Chamar no WhatsApp</a>
  </div>
</header>
<main id="conteudo">
  <section class="hero wrap" aria-labelledby="hero-title">
    <div class="hero-copy">
      <h1 id="hero-title"><span>Sistemas sob medida</span> <em>para o seu negócio.</em></h1>
      <p>Desenvolvemos sistemas para lojas, restaurantes e empresas que precisam organizar pedidos, estoque, agendamentos e rotinas internas. Também criamos sites e catálogos.</p>
      <div class="actions">
        <a class="button button-primary" href="${contactLink}" ${external}>Pedir orçamento no WhatsApp</a>
        <a class="button button-outline" href="${orderDemo.path}index.html">Testar painel de pedidos</a>
      </div>
      <button class="motion-toggle" type="button" hidden>Ativar animações</button>
    </div>
    ${heroArtwork()}
  </section>
  <section class="custom" id="sob-medida" aria-labelledby="custom-title">
    <div class="wrap custom-layout">
      <div class="custom-copy" data-enter>
        <h2 id="custom-title">Sistemas para o <em>dia a dia da empresa.</em></h2>
        <p>Partimos de como sua equipe trabalha hoje para definir o que vale centralizar, automatizar ou integrar.</p>
        <ul class="deliverables">
          <li><span><a class="text-link" href="segmentos/lojas/index.html#sistemas">Lojas e varejo</a> · Estoque, pedidos e cadastros de produtos.</span></li>
          <li><span><a class="text-link" href="segmentos/gastronomia/index.html#sistemas">Restaurantes</a> · Pedidos, reservas e rotinas de atendimento.</span></li>
          <li><span>Outros negócios · Agendamentos, portais para clientes, relatórios e fluxos internos.</span></li>
        </ul>
        <div class="actions">
          <a class="button button-primary" href="${systemLink}" ${external}>Pedir um sistema sob medida</a>
          <a class="text-link" href="${inventoryDemo.path}index.html">Testar painel de estoque</a>
        </div>
      </div>
      ${projectArtwork()}
    </div>
  </section>
  <section class="catalog" id="modelos" aria-labelledby="catalog-title">
    <div class="wrap">
      <div class="section-intro" data-enter>
        <h2 id="catalog-title">Demonstrações de sites</h2>
        <p>Explore cinco demonstrações e encontre um modelo pelo objetivo do site ou pelo setor da sua empresa.</p>
      </div>
      <div class="catalog-filters">
        ${filterGroup({ group: 'goal', label: 'Objetivo', all: 'Todos os objetivos', options: goals })}
        ${filterGroup({
          group: 'category',
          label: 'Setor',
          all: 'Todos os setores',
          options: categories.map(name => ({ id: name, name })),
        })}
        <div class="catalog-feedback">
          <p class="visually-hidden" id="filter-status" role="status"></p>
          <button class="text-link filter-reset" type="button" hidden>Limpar filtros</button>
        </div>
      </div>
      <div class="filter-empty" hidden>
        <h3>Nenhum modelo com esses filtros</h3>
        <p>Experimente buscar em outro setor ou escolha outro objetivo.</p>
      </div>
      <div class="model-grid">${models.map(modelCard).join('')}</div>
      <nav class="catalog-tools" aria-label="Ferramentas do catálogo">
        <a class="text-link" href="#personalizacao">Ver um modelo personalizado</a>
        <a class="text-link" href="personalizar/index.html">Testar com minha marca</a>
        <a class="text-link" href="comparar/index.html">Comparar dois modelos</a>
      </nav>
      <nav class="sector-directory" id="setores" aria-label="Sites por setor">
        <h3>Sites por setor</h3>
        <ul>${Object.values(sectors).map(sector => `<li><a href="segmentos/${sector.id}/index.html">${sector.name}</a></li>`).join('')}</ul>
        <a class="text-link" href="${sectorRequest}" ${external}>Sugerir um modelo para outro setor</a>
      </nav>
    </div>
  </section>
  ${comparison()}
  ${projectOptions()}
  ${referenceOffers()}
  ${processSteps()}
  ${frequentQuestions()}
  <section class="contact" id="orcamento" aria-labelledby="contact-title">
    <div class="wrap contact-layout" data-enter>
      <div class="section-intro">
        <h2 id="contact-title">Vamos conversar sobre <em>seu projeto?</em></h2>
        <p>Conte o que sua empresa quer organizar ou melhorar. A partir da conversa, podemos propor um sistema, um site ou um projeto que reúna os dois.</p>${site.email ? `\n        <p><a class="text-link" href="mailto:${escapeHtml(site.email)}">${escapeHtml(site.email)}</a></p>` : ''}
      </div>
      <a class="whatsapp-card" href="${contactLink}" ${external} data-loop>
        <span class="whatsapp-icon">${chatIcon}</span>
        <span class="whatsapp-details"><span>Chamar no WhatsApp</span><strong>${phone}</strong></span>
      </a>
    </div>
  </section>
</main>
<a class="floating-contact" href="${contactLink}" ${external} aria-label="Chamar a Barbetta Sistemas no WhatsApp" hidden>${chatIcon}<span>WhatsApp</span></a>
<footer class="site-footer">
  <div class="wrap footer-layout">
    ${brand}
    <p>Sistemas sob medida, sites e catálogos para empresas.</p>
    <nav aria-label="Navegação do rodapé"><a href="#sob-medida">Sistemas</a><a href="#modelos">Modelos de sites</a><a href="#como-funciona">Como funciona</a><a href="#duvidas">Dúvidas</a><a href="#orcamento">Contato</a></nav>
    ${clientProjects.length ? '<a class="text-link portfolio-link" href="projetos/index.html">Projetos de clientes</a>' : '<a class="text-link portfolio-link" href="segmentos/gastronomia/index.html">Sites para restaurantes</a>'}
    <button class="motion-toggle" type="button" hidden>Ativar animações</button>
  </div>
</footer>`,
  });
}

function modelScope(model, quote) {
  return `<section class="demo-scope" id="recursos-do-modelo" aria-labelledby="scope-title">
    <div class="container scope-layout">
      <div>
        <h2 id="scope-title">O que vem no modelo</h2>
        <ul class="scope-features">${model.scope.sections.map(section => `<li>${section}</li>`).join('')}</ul>
        <div class="scope-actions">
          <a class="scope-link" href="${quote}" ${external}>Pedir adaptação deste modelo</a>
          <a class="scope-text-link" href="../../personalizar/index.html?modelo=${model.id}">Testar com minha marca</a>
          <a class="scope-text-link" href="../../comparar/index.html?a=${model.id}">Comparar este modelo</a>
        </div>
        ${shareControl(new URL(`/modelos/${model.id}/`, site.origin).href, 'Copiar link da demonstração', false)}
      </div>
      <dl class="scope-details">
        <div>
          <dt>Nesta demonstração</dt>
          <dd>${model.scope.simulation} <a href="#simular">Testar a simulação</a></dd>
        </div>
        <div>
          <dt>Integrações sob proposta</dt>
          <dd>${model.scope.integrations}</dd>
        </div>
      </dl>
    </div>
  </section>`;
}

function demoPage(model) {
  const catalog = '../../index.html';
  const isRestaurant = model.id === restaurantOffer.modelId;
  const quote = whatsapp(isRestaurant ? restaurantOffer.quoteMessage : `Olá, Barbetta Sistemas! Gostei do modelo ${model.brand} e quero adaptá-lo para a minha empresa.`);
  const quoteLabel = isRestaurant ? restaurantOffer.quoteLabel : 'Quero este modelo';
  return page({
    title: `${model.brand} | Demonstração Barbetta Sistemas`,
    description: `Demonstração de site para ${model.category.toLowerCase()} desenvolvida pela Barbetta Sistemas.`,
    script: 'demo.js',
    sharing: true,
    root: '../../',
    className: 'demo',
    pathname: `/modelos/${model.id}/`,
    image: `/assets/share/${model.id}.jpg`,
    body: `
<a class="demo-skip" href="#conteudo">Ir para o conteúdo</a>
<div class="sample-bar">
  <div class="container sample-layout">
    <a href="${catalog}#modelos">Voltar aos modelos</a>
    <a class="sample-scope-link" href="#recursos-do-modelo">Recursos do modelo</a>
    <a class="sample-cta" href="${quote}" ${external}>${quoteLabel}</a>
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
        ${photo(model.image, { root: '../../', alt: model.alt, sizes: '(max-width: 760px) 100vw, 65vw', priority: true, className: 'demo-hero-image', portal: true })}
      </div>
    </section>
    <section class="demo-content" id="explorar">
      <div class="container">
        <h2>${model.section}</h2>
        <p class="section-description">${model.sectionIntro}</p>
        <div class="feature-grid${model.items.length === 2 ? ' two-items' : ''}">
          ${model.items.map(([title, description, tag, image, alt]) => `<article class="feature">
            ${image ? photo(image, { root: '../../', alt, sizes: '(max-width: 510px) 90vw, 45vw' }) : ''}
            <div class="feature-copy"><h3>${title}</h3><p>${description}</p>${tag ? `<strong>${tag}</strong>` : ''}</div>
          </article>`).join('')}
        </div>
      </div>
    </section>
    <section class="demo-about" id="sobre">
      <div class="container"><h2>${model.about}</h2><p>${model.aboutCopy}</p></div>
    </section>
    ${modelScope(model, quote)}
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
  <footer class="demo-footer"><div class="container"><span>${model.brand} · Marca fictícia</span><a href="${quote}" ${external}>Pedir este modelo no WhatsApp</a></div></footer>
</div>`,
  });
}

await mkdir(output, { recursive: true });
await cp(source, output, { recursive: true });
const newPages = { page, contactLink, whatsapp, photo };
const routes = [
  { path: '', html: homepage() },
  ...models.map(model => ({ path: `modelos/${model.id}/`, html: demoPage(model) })),
  ...models.map(model => ({ path: `segmentos/${sectors[model.id].id}/`, html: sectorPage(model, newPages) })),
  { path: 'comparar/', html: modelsComparisonPage(newPages) },
  { path: 'personalizar/', html: previewPage(newPages), index: false },
  { path: orderDemo.path, html: ordersDemoPage(newPages) },
  { path: inventoryDemo.path, html: inventoryDemoPage(newPages) },
  { path: restaurantOffer.guidePath, html: restaurantGuidePage(newPages) },
  { path: 'projetos/', html: portfolioPage(newPages), index: clientProjects.length > 0 },
];
await Promise.all(routes.map(async ({ path, html }) => {
  const route = new URL(path, output);
  await mkdir(route, { recursive: true });
  await writeFile(new URL('index.html', route), html);
}));
const sitemap = routes.filter(route => route.index !== false)
  .map(route => `  <url><loc>${escapeHtml(new URL(`/${route.path}`, site.origin).href)}</loc></url>`)
  .join('\n');
await Promise.all([
  writeFile(new URL('sitemap.xml', output), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`),
  writeFile(new URL('robots.txt', output), `User-agent: *\nAllow: /\nSitemap: ${new URL('/sitemap.xml', site.origin).href}\n`),
]);
console.log(`Site gerado em dist/ com ${routes.length} páginas.`);
