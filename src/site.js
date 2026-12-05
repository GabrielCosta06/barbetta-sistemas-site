const siteHeader = document.querySelector('.site-header');
const menu = document.querySelector('.menu-toggle');
const navLinks = document.querySelectorAll('.site-nav a');

function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  siteHeader.classList.remove('menu-open');
}

menu.addEventListener('click', () => {
  const open = siteHeader.classList.toggle('menu-open');
  menu.setAttribute('aria-expanded', String(open));
});

siteHeader.addEventListener('keydown', event => {
  if (event.key === 'Escape' && siteHeader.classList.contains('menu-open')) {
    closeMenu();
    menu.focus();
  }
});

siteHeader.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', closeMenu));

function updateNavigation() {
  const section = window.location.hash || '#inicio';
  for (const link of navLinks) {
    if (link.hash === section) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

window.addEventListener('hashchange', updateNavigation);
updateNavigation();

const filters = document.querySelector('.filters');
const modelGrid = document.querySelector('.model-grid');
const filterButtons = filters.querySelectorAll('button');
const cards = modelGrid.querySelectorAll('.model-card');
const filterStatus = document.querySelector('#filter-status');

filters.addEventListener('click', event => {
  const button = event.target.closest('button[data-filter]');
  if (!button) return;

  const category = button.dataset.filter;
  const showAll = category === 'Todos';
  modelGrid.classList.toggle('filtered', !showAll);
  for (const filter of filterButtons) {
    filter.setAttribute('aria-pressed', String(filter === button));
  }
  let visible = 0;
  for (const card of cards) {
    card.hidden = !showAll && card.dataset.category !== category;
    if (!card.hidden) visible += 1;
  }
  filterStatus.textContent = visible === 1 ? '1 modelo exibido.' : `${visible} modelos exibidos.`;
});

const brief = document.querySelector('#brief-form');
const briefStatus = document.querySelector('#brief-status');
const projectType = brief.elements.tipo;
const modelField = document.querySelector('#model-field');
const modelSelect = brief.elements.modelo;

function updateModelField() {
  const usingModel = projectType.value === 'modelo';
  modelField.hidden = !usingModel;
  modelSelect.disabled = !usingModel;
  modelSelect.required = usingModel;
}

projectType.addEventListener('change', updateModelField);
const selectedModel = new URLSearchParams(window.location.search).get('modelo');
if (selectedModel && Array.from(modelSelect.options).some(option => option.value === selectedModel)) {
  projectType.value = 'modelo';
  modelSelect.value = selectedModel;
}
updateModelField();

document.querySelectorAll('[data-project]').forEach(link => {
  link.addEventListener('click', () => {
    projectType.value = link.dataset.project;
    updateModelField();
  });
});

brief.addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(brief);
  const summary = [
    'Briefing de site | Barbetta Sites',
    '',
    `Nome: ${fields.get('nome').trim()}`,
    `Empresa: ${fields.get('empresa').trim()}`,
    `E-mail: ${fields.get('email').trim()}`,
    `Tipo de projeto: ${projectType.selectedOptions[0].textContent}`,
  ];
  if (!modelSelect.disabled) {
    summary.push(`Modelo: ${modelSelect.selectedOptions[0].textContent}`);
  }
  summary.push('', 'Sobre o projeto', fields.get('projeto').trim());

  const file = new Blob([summary.join('\r\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(file);
  const download = document.createElement('a');
  download.href = url;
  download.download = 'briefing-barbetta-sites.txt';
  document.body.append(download);
  download.click();
  download.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  briefStatus.textContent = 'Download iniciado. Guarde o briefing para compartilhar ao pedir seu orçamento.';
});
