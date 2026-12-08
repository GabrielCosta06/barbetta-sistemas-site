import { goals, models } from './modelos.mjs';
import { clientProjects, inventoryDemo, orderDemo, restaurantOffer, sectors, site } from './marketing.mjs';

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
        <a class="brand" href="${root}index.html#inicio"><span class="brand-mark" aria-hidden="true">B</span>Barbetta Sistemas</a>
        <nav aria-label="Navegação principal">
          <a class="text-link" href="${root}index.html#modelos">Catálogo</a>
          ${contactLink ? `<a class="button button-outline" href="${contactLink}" ${external}>Chamar no WhatsApp</a>` : ''}
        </nav>
      </div>
    </header>`;
}

function subpageFooter(root) {
  return `<footer class="site-footer">
    <div class="wrap footer-layout">
      <a class="brand" href="${root}index.html#inicio">Barbetta Sistemas</a>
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
  const isRetail = sector.id === 'lojas';
  if (model.id === restaurantOffer.modelId) {
    return restaurantPage(model, { page, whatsapp, photo }, root);
  }
  const quote = whatsapp(`Olá, Barbetta Sistemas! Quero conversar sobre um site para o setor de ${sector.name.toLowerCase()}.`);
  return page({
    title: `${sector.title} | Barbetta Sistemas`,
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
        </section>${isRetail ? systemSection(whatsapp, 'Sistemas sob medida para lojas', 'Organize cadastro de produtos, controle de estoque e acompanhamento de pedidos em um fluxo adequado à sua equipe. Podemos avaliar o que precisa conversar com o caixa, o e-commerce ou as ferramentas que a loja já usa.', 'Quero conversar sobre um sistema para a minha loja.', `${root}${inventoryDemo.path}index.html`) : ''}
      </main>
      ${subpageFooter(root)}
    `,
  });
}

function systemSection(whatsapp, title, description, message, demoUrl) {
  const quote = whatsapp(`Olá, Barbetta Sistemas! ${message}`);
  return `<section class="wrap segment-details" id="sistemas" aria-labelledby="sistemas-title">
    <div class="offer-card review-card">
      <h2 id="sistemas-title">${title}</h2>
      <p>${description}</p>
      <div class="actions">${demoUrl ? `\n        <a class="button button-primary" href="${demoUrl}">Testar o painel</a>` : ''}
        <a class="button button-${demoUrl ? 'outline' : 'primary'}" href="${quote}" ${external}>Conversar sobre um sistema</a>
      </div>
    </div>
  </section>`;
}

function restaurantPage(model, { page, whatsapp, photo }, root) {
  const { quoteLabel, quoteMessage, reviewLabel, reviewMessage, guideTitle, guidePath } = restaurantOffer;
  const quote = whatsapp(quoteMessage);
  const demoPath = `${root}modelos/${model.id}/index.html`;
  const previewPath = `${root}personalizar/index.html?modelo=${model.id}&amp;tela=celular`;
  return page({
    title: 'Sistemas e sites para restaurantes | Barbetta Sistemas',
    description: 'Sistemas sob medida para pedidos, reservas e rotinas de restaurantes. Conheça também o site com cardápio online e WhatsApp.',
    pathname: '/segmentos/gastronomia/',
    image: `/assets/share/${model.id}.jpg`,
    root,
    body: `
      ${subpageHeader(root)}
      <main id="conteudo" class="subpage">
        <section class="segment-hero wrap">
          <div>
            <h1>${restaurantOffer.title}</h1>
            <p>${restaurantOffer.description}</p>
            <div class="actions">
              <a class="button button-primary" href="${quote}" ${external}>${quoteLabel}</a>
              <a class="button button-outline" href="${demoPath}">Ver demonstração</a>
            </div>
          </div>
          ${photo(model.image, { root, alt: model.alt, sizes: '(max-width: 760px) 90vw, 43vw', priority: true })}
        </section>
        <section class="wrap segment-details" aria-labelledby="pacote-title">
          <h2 id="pacote-title">O que vem no site</h2>
          <div class="segment-grid">
            <article><h3>Cardápio para celular</h3><p>Pratos, bebidas e preços organizados por categoria, com as fotos que você enviar.</p></article>
            <article><h3>Informações da casa</h3><p>Endereço, horários e link para rotas em um único lugar.</p></article>
            <article><h3>Pedidos de reserva</h3><p>O botão abre uma conversa com sua equipe no WhatsApp, onde vocês confirmam a disponibilidade.</p></article>
          </div>
          <p class="tool-intro">Na proposta, combinamos valor, prazo, domínio, hospedagem e quem atualiza o cardápio. Se você já usa uma plataforma de reservas, podemos avaliar a integração.</p>
          <div class="actions">
            <a class="button button-outline" href="${previewPath}">Testar com a minha marca</a>
            <a class="text-link" href="${root}${guidePath}index.html">${guideTitle}</a>
          </div>
        </section>
        <section class="wrap segment-details" aria-labelledby="analise-title">
          <div class="offer-card review-card">
            <h2 id="analise-title">Como seu cardápio aparece no celular?</h2>
            <p>Mande o link atual pelo WhatsApp. A análise gratuita mostra um ponto que dificulta a consulta e uma forma de ajustar. Se você ainda não tem um link, diga onde seus clientes costumam ver o cardápio.</p>
            <a class="button button-outline" href="${whatsapp(reviewMessage)}" ${external}>${reviewLabel}</a>
          </div>
        </section>
        ${systemSection(whatsapp, 'Sistemas sob medida para restaurantes', 'Organize pedidos, acompanhe reservas e centralize rotinas de atendimento. Podemos desenhar um fluxo para sua equipe e avaliar integrações com as ferramentas que a casa já usa.', 'Quero conversar sobre um sistema para o meu restaurante.', `${root}${orderDemo.path}index.html`)}
      </main>
      ${subpageFooter(root)}
    `,
  });
}

export function ordersDemoPage({ page, whatsapp }) {
  const root = '../../';
  const quote = whatsapp(orderDemo.quoteMessage);
  return page({
    title: `${orderDemo.title} | Barbetta Sistemas`,
    description: 'Teste um painel de pedidos para restaurantes. Registre um pedido fictício e acompanhe da chegada até ficar pronto.',
    pathname: `/${orderDemo.path}`,
    root,
    script: 'orders-demo.js',
    body: `
      ${subpageHeader(root)}
      <main id="conteudo" class="wrap subpage system-demo">
        <a class="text-link" href="${root}segmentos/gastronomia/index.html#sistemas">Sistemas para restaurantes</a>
        <header class="system-demo-heading">
          <div>
            <h1>${orderDemo.title}</h1>
            <p class="tool-intro">Adicione um pedido fictício e acompanhe cada etapa, do recebimento até ficar pronto.</p>
          </div>
          <a class="button button-primary" href="${quote}" ${external}>Quero esse fluxo no meu negócio</a>
        </header>
        <p data-orders-fallback>Ative o JavaScript para testar o painel.</p>
        <div data-orders-demo hidden>
          <section class="system-demo-compose" aria-labelledby="orders-form-title">
            <div class="system-demo-section-heading">
              <h2 id="orders-form-title">Novo pedido</h2>
              <button class="text-link" type="button" data-reset-orders>Reiniciar demonstração</button>
            </div>
            <form class="system-demo-form order-entry-form" data-order-form>
              <label>Item
                <select name="item" required>
                  <option>Hambúrguer da casa</option>
                  <option>Porção de batatas</option>
                  <option>Prato do dia</option>
                  <option>Suco natural</option>
                </select>
              </label>
              <label>Quantidade <input name="quantity" type="number" value="1" min="1" max="20" required></label>
              <label>Canal
                <select name="channel" required>
                  <option>Balcão</option>
                  <option>Salão</option>
                  <option>WhatsApp</option>
                </select>
              </label>
              <button class="button button-primary" type="submit">Adicionar pedido</button>
            </form>
            <p class="system-demo-feedback" role="status" data-order-status></p>
          </section>
          <section class="orders-queue" aria-labelledby="orders-queue-title">
            <div class="system-demo-section-heading">
              <h2 id="orders-queue-title">Pedidos do dia</h2>
              <p data-pending-orders></p>
            </div>
            <div class="orders-board">
              <section class="orders-column" data-order-stage="received" aria-labelledby="orders-received">
                <h3 id="orders-received">Recebido <span data-order-count></span></h3>
                <div data-order-list></div>
              </section>
              <section class="orders-column" data-order-stage="preparing" aria-labelledby="orders-preparing">
                <h3 id="orders-preparing">Em preparo <span data-order-count></span></h3>
                <div data-order-list></div>
              </section>
              <section class="orders-column" data-order-stage="ready" aria-labelledby="orders-ready">
                <h3 id="orders-ready">Pronto <span data-order-count></span></h3>
                <div data-order-list></div>
              </section>
            </div>
          </section>
          <template data-order-card>
            <article class="order-card" tabindex="-1">
              <h4 data-order-label></h4>
              <p data-order-item></p>
              <p class="order-channel" data-order-channel></p>
              <button class="button button-outline" type="button" data-advance-order></button>
            </article>
          </template>
        </div>
      </main>
      ${subpageFooter(root)}`.replace(/^[ \t]+$/gm, ''),
  });
}

export function inventoryDemoPage({ page, whatsapp }) {
  const root = '../../';
  const quote = whatsapp(inventoryDemo.quoteMessage);
  return page({
    title: `${inventoryDemo.title} | Barbetta Sistemas`,
    description: 'Teste entradas, saídas e reservas em um painel de estoque para lojas. Veja o saldo disponível e os produtos que precisam de reposição.',
    pathname: `/${inventoryDemo.path}`,
    root,
    script: 'inventory-demo.js',
    body: `
      ${subpageHeader(root)}
      <main id="conteudo" class="wrap subpage system-demo">
        <a class="text-link" href="${root}segmentos/lojas/index.html#sistemas">Sistemas para lojas</a>
        <header class="system-demo-heading">
          <div>
            <h1>${inventoryDemo.title}</h1>
            <p class="tool-intro">Registre entradas, saídas e reservas fictícias. Veja o que está disponível para vender e o que precisa de reposição.</p>
          </div>
          <a class="button button-primary" href="${quote}" ${external}>Quero esse controle na minha loja</a>
        </header>
        <p data-inventory-fallback>Ative o JavaScript para testar o painel.</p>
        <div data-inventory-demo hidden>
          <section class="system-demo-compose" aria-labelledby="inventory-form-title">
            <div class="system-demo-section-heading">
              <h2 id="inventory-form-title">Movimentar estoque</h2>
              <button class="text-link" type="button" data-reset-inventory>Reiniciar demonstração</button>
            </div>
            <form class="system-demo-form inventory-entry-form" data-inventory-form>
              <label>Produto
                <select name="product" required>
                  ${inventoryDemo.products.map(product => `<option value="${product.id}">${product.name}</option>`).join('\n                  ')}
                </select>
              </label>
              <label>Movimentação
                <select name="movement" required>
                  <option value="receipt">Entrada de mercadoria</option>
                  <option value="sale">Saída sem reserva</option>
                  <option value="reserve">Reservar unidades</option>
                  <option value="release">Liberar reserva</option>
                  <option value="fulfill">Confirmar retirada reservada</option>
                </select>
              </label>
              <label>Quantidade <input name="quantity" type="number" value="1" min="1" max="1000" required></label>
              <button class="button button-primary" type="submit">Registrar movimentação</button>
            </form>
            <p class="system-demo-feedback" role="status" data-inventory-feedback></p>
          </section>
          <section class="stock-section" aria-labelledby="stock-title">
            <div class="system-demo-section-heading">
              <h2 id="stock-title">Produtos</h2>
              <p data-inventory-summary></p>
            </div>
            <p class="stock-description">O saldo disponível é o total em estoque menos as unidades reservadas.</p>
            <div class="stock-grid">
              ${inventoryDemo.products.map(product => `<article class="stock-card" data-stock-product="${product.id}" data-total="${product.total}" data-reserved="${product.reserved}" data-minimum="${product.minimum}">
                <p class="stock-sku">${product.id}</p>
                <h3>${product.name}</h3>
                <dl>
                  <div><dt>Total</dt><dd data-stock-total></dd></div>
                  <div><dt>Reservado</dt><dd data-stock-reserved></dd></div>
                  <div><dt>Disponível</dt><dd data-stock-available></dd></div>
                </dl>
                <div class="stock-card-footer"><span data-stock-status></span><span>Mínimo: ${product.minimum}</span></div>
              </article>`).join('\n              ')}
            </div>
          </section>
          <section class="stock-section" aria-labelledby="stock-history-title">
            <div class="system-demo-section-heading">
              <h2 id="stock-history-title">Últimas movimentações</h2>
            </div>
            <p class="stock-description" data-stock-empty>Nenhuma movimentação nesta demonstração.</p>
            <ol class="stock-history" data-stock-history></ol>
          </section>
        </div>
      </main>
      ${subpageFooter(root)}`.replace(/^[ \t]+$/gm, ''),
  });
}

export function restaurantGuidePage({ page, whatsapp }) {
  const { guideTitle, guidePath, quoteMessage, quoteLabel } = restaurantOffer;
  const root = '../../';
  const quote = whatsapp(quoteMessage);
  const description = 'Veja o que muda o preço de um site para restaurante e o que pedir na proposta para comparar escopo, domínio, hospedagem e manutenção.';
  return page({
    title: `${guideTitle} | Barbetta Sistemas`,
    description,
    pathname: `/${guidePath}`,
    image: `/assets/share/${restaurantOffer.modelId}.jpg`,
    root,
    body: `
      ${subpageHeader(root, quote)}
      <main id="conteudo" class="wrap subpage tool-page restaurant-guide">
        <h1>${guideTitle}</h1>
        <p class="tool-intro">Um site com cardápio, horários, endereço e botão de WhatsApp tem um escopo menor que um projeto com pedidos online, agenda de reservas ou painel de edição. O orçamento depende dessas escolhas e do material que você já tem.</p>
        <section aria-labelledby="valor-site">
          <h2 id="valor-site">O que entra no orçamento</h2>
          <dl>
            <dt>Estrutura e conteúdo</dt><dd>Quantidade de páginas, itens do cardápio, fotos disponíveis e necessidade de editar textos.</dd>
            <dt>Pedidos e reservas</dt><dd>O botão de WhatsApp abre uma conversa. Uma agenda com disponibilidade em tempo real ou um checkout exige integração e pode ter custos próprios.</dd>
            <dt>Domínio, hospedagem e atualizações</dt><dd>Peça os valores recorrentes, os prazos de renovação, a titularidade do domínio e quem vai publicar mudanças de preço ou de prato.</dd>
          </dl>
        </section>
        <section aria-labelledby="comparar-propostas">
          <h2 id="comparar-propostas">Como comparar duas propostas</h2>
          <p>Compare o valor da criação, o custo para manter o site, o prazo a partir do envio do material, as revisões e o suporte após a publicação. Se o cardápio muda com frequência, peça para ver como uma alteração será feita.</p>
        </section>
        <section aria-labelledby="pedir-orcamento">
          <h2 id="pedir-orcamento">O que enviar para receber um valor</h2>
          <p>Envie o link do cardápio ou perfil atual, indique como recebe pedidos ou reservas hoje e diga se tem uma data para publicar.</p>
          <div class="actions">
            <a class="button button-primary" href="${quote}" ${external}>${quoteLabel}</a>
            <a class="button button-outline" href="${root}segmentos/gastronomia/index.html">Ver o site para restaurantes</a>
          </div>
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
    title: 'Prévia com a sua marca | Barbetta Sistemas',
    description: 'Teste nome e cor da sua empresa em um modelo da Barbetta Sistemas e compartilhe a prévia.',
    pathname: '/personalizar/',
    noindex: true,
    root: '../',
    script: 'marketing-tools.js',
    sharing: true,
    body: `
      ${subpageHeader('../', contactLink)}
      <main id="conteudo" class="wrap subpage tool-page" data-brand-tool>
        <h1>Experimente sua marca no modelo</h1>
        <p class="tool-intro">Escolha um modelo, teste nome e cor e peça um orçamento com a prévia que você montou.</p>
        <div class="brand-tool-grid">
          <div class="tool-controls">
            <label>Modelo<select data-preview-model>${options()}</select></label>
            <label>Nome da empresa<input type="text" maxlength="60" placeholder="Ex.: Minha Empresa" data-preview-input></label>
            <label class="tool-color">Cor da marca <input type="color" value="${palette[first.theme]}" data-preview-color></label>
            <a class="button button-primary" href="${contactLink}" data-preview-contact ${external}>Pedir orçamento desta prévia</a>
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
    title: 'Comparar modelos de sites | Barbetta Sistemas',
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
    title: 'Projetos de clientes | Barbetta Sistemas',
    description: 'Portfólio de projetos de sites da Barbetta Sistemas e acesso ao catálogo de demonstrações.',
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
        </article>`).join('')}</div>` : `<p class="tool-intro">Este espaço é reservado aos projetos que a Barbetta Sistemas publicar com autorização dos clientes.</p>
        <a class="button button-primary" href="../index.html#modelos">Explorar as demonstrações</a>`}
      </main>
      ${subpageFooter('../')}
    `,
  });
}
