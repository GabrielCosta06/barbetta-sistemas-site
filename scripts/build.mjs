import { cp, mkdir, writeFile } from 'node:fs/promises';
import { goals, models } from './modelos.mjs';

const output = new URL('../dist/', import.meta.url);
const source = new URL('../src/', import.meta.url);
const categories = [...new Set(models.map(model => model.category))];
const restaurant = models.find(model => model.id === 'terra-e-brasa');
const brand = '<a class="brand" href="#inicio" aria-label="Barbetta Sites, início"><span class="brand-mark" aria-hidden="true">B</span>Barbetta Sites</a>';
const phone = '+55 (19) 99836-8671';
const whatsapp = message => `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
const contactLink = whatsapp('Olá, Barbetta Sites! Quero conversar sobre um site para a minha empresa.');
const customLink = whatsapp('Olá, Barbetta Sites! Quero conversar sobre um site 100% personalizado para a minha empresa.');
const faqLink = whatsapp('Olá, Barbetta Sites! Tenho uma dúvida antes de contratar um site.');
const external = 'target="_blank" rel="noopener"';
const chatIcon = `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
  <path d="M26.6 15.7a10.6 10.6 0 0 1-15.4 9.5l-5.7 1.6 1.5-5.6a10.6 10.6 0 1 1 19.6-5.5Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
  <path d="M12.7 10.7c-.3-.7-.6-.7-.9-.7-.8 0-1.5.8-1.7 1.5-.8 2.8 3 7.3 5.8 8.6 1.3.6 3 .9 3.9.1.4-.3.7-1 .7-1.6 0-.2-.1-.4-.5-.6l-2.1-1.1c-.3-.1-.5-.1-.7.2l-.8.9c-.2.2-.4.2-.8 0-1.4-.6-2.6-1.7-3.3-3-.1-.3-.1-.5.1-.7l.6-.7c.2-.3.3-.5.1-.8l-.4-2.1Z" fill="currentColor"/>
</svg>`;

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
  <link rel="stylesheet" href="${root}transitions.css">
  <script src="${root}navigation.js" blocking="render"></script>
  <script src="${root}${script}" defer></script>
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
      <img src="assets/${image}" alt="" width="768" height="341" loading="lazy">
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
          <a class="button button-primary" href="#sob-medida">Entender o projeto sob medida</a>
        </article>
      </div>
    </div>
  </section>`;
}

function processSteps() {
  return `<section class="process" id="como-funciona" aria-labelledby="process-title">
    <div class="wrap">
      <div class="section-intro" data-enter>
        <h2 id="process-title">Como funciona a contratação</h2>
        <p>O caminho da primeira conversa até o site no ar.</p>
      </div>
      <ol class="process-steps">
        <li>
          <h3><a href="${contactLink}" ${external}>Conversa no WhatsApp</a></h3>
          <p>Conte sobre sua empresa e o que o site precisa fazer. Se gostou de um modelo, diga qual.</p>
        </li>
        <li>
          <h3>Proposta</h3>
          <p>Você recebe uma proposta com as páginas, os recursos, o valor e o prazo para revisar antes de aprovar.</p>
        </li>
        <li>
          <h3>Criação</h3>
          <p>Com a proposta aprovada, criamos o site e enviamos uma prévia para sua revisão antes de publicar.</p>
        </li>
      </ol>
      <a class="text-link process-link" href="#duvidas">Ver dúvidas frequentes</a>
    </div>
  </section>`;
}

function frequentQuestions() {
  const questions = [
    ['Preciso já ter um domínio?', 'Se você já tem um domínio, podemos usar esse endereço no novo site. Se precisa registrar um, conversamos sobre o nome, a titularidade, o acesso à conta e a renovação antes de fechar.'],
    ['Como funciona a hospedagem?', 'Na proposta, indicamos onde o site ficará hospedado, quem vai administrar o serviço e quais custos e renovações se aplicam. Se você já tem hospedagem, avaliamos se ela atende ao projeto.'],
    ['A manutenção está incluída?', 'A proposta descreve o suporte combinado após a publicação. Manutenção recorrente, backups e atualizações técnicas podem entrar no escopo conforme o projeto.'],
    ['Como faço para atualizar textos e fotos?', 'Se você pretende editar o conteúdo com frequência, podemos prever um painel de edição. A proposta indica quais partes você poderá atualizar e como solicitar outras alterações.'],
    ['O que preciso preparar para começar?', 'Tenha em mente o objetivo do site e os serviços ou produtos que quer apresentar. Separe o logotipo, as fotos, os textos e as referências que já tiver. Na conversa inicial, combinamos quem prepara os materiais que faltarem.'],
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
      <a href="#como-funciona">Como funciona</a>
    </nav>
    <a class="button button-outline header-action" href="${contactLink}" ${external}>Chamar no WhatsApp</a>
  </div>
</header>
<main id="conteudo">
  <section class="hero wrap" aria-labelledby="hero-title">
    <div class="hero-copy">
      <h1 id="hero-title"><span>Seu negócio</span> <span>merece um site</span> <em>à altura.</em></h1>
      <p>Sites profissionais para empresas de todos os tamanhos. Escolha um modelo ou crie seu site sob medida.</p>
      <div class="actions">
        <a class="button button-primary" href="#modelos">Explorar modelos</a>
        <a class="button button-outline" href="#sob-medida">Criar do zero</a>
      </div>
      <button class="motion-toggle" type="button" hidden>Ativar animações</button>
    </div>
    ${heroArtwork()}
  </section>
  <section class="catalog" id="modelos" aria-labelledby="catalog-title">
    <div class="wrap">
      <div class="section-intro" data-enter>
        <h2 id="catalog-title">Encontre seu ponto de partida.</h2>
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
      <a class="text-link catalog-link" href="#personalizacao">Ver um modelo personalizado</a>
    </div>
  </section>
  ${comparison()}
  ${projectOptions()}
  <section class="custom" id="sob-medida" aria-labelledby="custom-title">
    <div class="wrap custom-layout">
      <div class="custom-copy" data-enter>
        <h2 id="custom-title">Seu site, <em>do zero.</em></h2>
        <p>Um projeto 100% personalizado para a sua empresa. Definimos juntos o que o site precisa fazer e desenhamos cada página para a sua marca.</p>
        <ul class="deliverables">
          <li>Estrutura e conteúdo</li>
          <li>Design para a sua marca</li>
          <li>Desenvolvimento responsivo</li>
        </ul>
        <a class="button button-primary" href="${customLink}" ${external}>Pedir um site sob medida</a>
      </div>
      ${projectArtwork()}
    </div>
  </section>
  ${processSteps()}
  ${frequentQuestions()}
  <section class="contact" id="orcamento" aria-labelledby="contact-title">
    <div class="wrap contact-layout" data-enter>
      <div class="section-intro">
        <h2 id="contact-title">Vamos criar <em>seu site?</em></h2>
        <p>Me chama no WhatsApp e me conta o que a sua empresa precisa. A gente pode adaptar um dos modelos ou criar seu site do zero.</p>
      </div>
      <a class="whatsapp-card" href="${contactLink}" ${external} data-loop>
        <span class="whatsapp-icon">${chatIcon}</span>
        <span class="whatsapp-details"><span>Chamar no WhatsApp</span><strong>${phone}</strong></span>
      </a>
    </div>
  </section>
</main>
<footer class="site-footer">
  <div class="wrap footer-layout">
    ${brand}
    <p>Sites profissionais para empresas.</p>
    <nav aria-label="Navegação do rodapé"><a href="#modelos">Modelos</a><a href="#sob-medida">Sob medida</a><a href="#como-funciona">Como funciona</a><a href="#duvidas">Dúvidas</a><a href="#orcamento">Contato</a></nav>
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
        <a class="scope-link" href="${quote}" ${external}>Pedir adaptação deste modelo</a>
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
  const quote = whatsapp(`Olá, Barbetta Sites! Gostei do modelo ${model.brand} e quero adaptá-lo para a minha empresa.`);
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
    <a class="sample-scope-link" href="#recursos-do-modelo">Recursos do modelo</a>
    <a class="sample-cta" href="${quote}" ${external}>Quero este modelo</a>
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
        <img class="demo-hero-image" src="../../assets/${model.image}" alt="${model.alt}" width="768" height="341" fetchpriority="high" data-portal-image>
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
await writeFile(new URL('index.html', output), homepage());
await Promise.all(models.map(async model => {
  const route = new URL(`modelos/${model.id}/`, output);
  await mkdir(route, { recursive: true });
  await writeFile(new URL('index.html', route), demoPage(model));
}));
console.log(`Site gerado em dist/ com ${models.length} demonstrações.`);
