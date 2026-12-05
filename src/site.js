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

siteHeader.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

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
const root = document.documentElement;
let requestedFilter = filterButtons[0];
let filterTransition;

for (const card of cards) {
  card.style.setProperty('--filter-name', `card-${card.dataset.modelId}`);
}

function applyFilter(button) {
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
}

filters.addEventListener('click', event => {
  const button = event.target.closest('button[data-filter]');
  if (!button || button === requestedFilter) return;
  requestedFilter = button;
  filterTransition?.skipTransition();

  if (root.classList.contains('motion-paused') || !document.startViewTransition) {
    applyFilter(button);
    return;
  }

  root.classList.add('is-filtering');
  const transition = document.startViewTransition(() => {
    if (button === requestedFilter) applyFilter(button);
  });
  filterTransition = transition;
  transition.finished.then(() => {
    if (filterTransition === transition) {
      root.classList.remove('is-filtering');
      filterTransition = null;
    }
  });
});

const comparison = document.querySelector('[data-comparison]');
const comparisonRange = comparison.querySelector('.comparison-range');

function updateComparison() {
  const original = comparisonRange.valueAsNumber;
  comparison.style.setProperty('--comparison-position', original);
  comparison.dataset.reveal = original === 0 ? 'personalized' : original === 100 ? 'original' : 'both';
  comparisonRange.setAttribute('aria-valuetext', `${original}% do modelo original e ${100 - original}% da versão personalizada`);
}

updateComparison();
comparisonRange.hidden = false;
comparisonRange.addEventListener('input', updateComparison);

const heroArt = document.querySelector('.hero-art');
const finePointer = window.matchMedia('(any-hover: hover) and (any-pointer: fine)');
let sceneFrame = 0;

heroArt.addEventListener('pointermove', event => {
  if (event.pointerType === 'touch' || !finePointer.matches || root.classList.contains('motion-paused')) return;
  cancelAnimationFrame(sceneFrame);
  const { clientX, clientY } = event;
  sceneFrame = requestAnimationFrame(() => {
    const rect = heroArt.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    heroArt.style.setProperty('--tilt-x', (2 * x - 1).toFixed(3));
    heroArt.style.setProperty('--tilt-y', (2 * y - 1).toFixed(3));
    heroArt.style.setProperty('--light-x', `${100 * x}%`);
    heroArt.style.setProperty('--light-y', `${100 * y}%`);
    heroArt.classList.add('is-tracking');
  });
});

heroArt.addEventListener('pointerleave', () => {
  cancelAnimationFrame(sceneFrame);
  heroArt.style.removeProperty('--tilt-x');
  heroArt.style.removeProperty('--tilt-y');
  heroArt.classList.remove('is-tracking');
});

const animatedSections = document.querySelectorAll('[data-enter], [data-loop]');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const loops = entry.target.hasAttribute('data-loop');
      if (loops) entry.target.classList.toggle('is-looping', entry.isIntersecting);
      if (!entry.isIntersecting) continue;
      if (entry.target.hasAttribute('data-enter')) entry.target.classList.add('is-entered');
      if (!loops) observer.unobserve(entry.target);
    }
  }, { threshold: 0.08 });
  animatedSections.forEach(element => observer.observe(element));
}
