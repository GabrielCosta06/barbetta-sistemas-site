const siteHeader = document.querySelector('.site-header');
const menu = document.querySelector('.menu-toggle');
const navLinks = document.querySelectorAll('.site-nav a');

function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  siteHeader.classList.remove('menu-open');
  updateContactShortcut();
}

menu.addEventListener('click', () => {
  const open = siteHeader.classList.toggle('menu-open');
  menu.setAttribute('aria-expanded', String(open));
  updateContactShortcut();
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

const floatingContact = document.querySelector('.floating-contact');
const mobileContact = window.matchMedia('(max-width: 760px)');
const heroSection = document.querySelector('.hero');
const shortcutObstacles = document.querySelectorAll('.catalog-filters, .comparison, .contact, .site-footer');

function updateContactShortcut() {
  const heroPassed = heroSection.getBoundingClientRect().bottom <= 0;
  const obstructsContent = Array.from(shortcutObstacles).some(section => {
    const { top, bottom } = section.getBoundingClientRect();
    return top < innerHeight && bottom > 0;
  });
  floatingContact.hidden = !mobileContact.matches || !heroPassed || obstructsContent || siteHeader.classList.contains('menu-open');
}

if ('IntersectionObserver' in window) {
  const shortcutObserver = new IntersectionObserver(updateContactShortcut);
  shortcutObserver.observe(heroSection);
  shortcutObstacles.forEach(section => shortcutObserver.observe(section));
} else {
  window.addEventListener('scroll', updateContactShortcut, { passive: true });
}
mobileContact.addEventListener('change', updateContactShortcut);
updateContactShortcut();

const filters = document.querySelector('.catalog-filters');
const modelGrid = document.querySelector('.model-grid');
const filterButtons = filters.querySelectorAll('button[data-filter]');
const cards = modelGrid.querySelectorAll('.model-card');
const filterStatus = document.querySelector('#filter-status');
const filterReset = filters.querySelector('.filter-reset');
const filterEmpty = document.querySelector('.filter-empty');
const root = document.documentElement;
const selectedFilters = { goal: 'all', category: 'all' };
let filterTransition;

for (const card of cards) {
  card.style.setProperty('--filter-name', `card-${card.dataset.modelId}`);
}

function applyFilters() {
  const { goal, category } = selectedFilters;
  const filtered = goal !== 'all' || category !== 'all';
  modelGrid.classList.toggle('filtered', filtered);
  for (const filter of filterButtons) {
    const group = filter.closest('[data-filter-group]').dataset.filterGroup;
    filter.setAttribute('aria-pressed', String(filter.dataset.filter === selectedFilters[group]));
  }

  let visible = 0;
  for (const card of cards) {
    const matchesGoal = goal === 'all' || card.dataset.goals.split(' ').includes(goal);
    const matchesCategory = category === 'all' || card.dataset.category === category;
    card.hidden = !matchesGoal || !matchesCategory;
    if (!card.hidden) visible += 1;
  }

  modelGrid.hidden = visible === 0;
  filterEmpty.hidden = visible !== 0;
  filterReset.hidden = !filtered;
  filterStatus.classList.toggle('visually-hidden', !filtered);
  filterStatus.textContent = visible === 1 ? '1 modelo encontrado' : `${visible} modelos encontrados`;
}

function updateFilters() {
  filterTransition?.skipTransition();

  if (root.classList.contains('motion-paused') || !document.startViewTransition) {
    applyFilters();
    return;
  }

  root.classList.add('is-filtering');
  const transition = document.startViewTransition(applyFilters);
  filterTransition = transition;
  transition.finished.then(() => {
    if (filterTransition === transition) {
      root.classList.remove('is-filtering');
      filterTransition = null;
    }
  });
}

filters.addEventListener('click', event => {
  const button = event.target.closest('button[data-filter]');
  if (!button) return;
  const group = button.closest('[data-filter-group]').dataset.filterGroup;
  if (button.dataset.filter === selectedFilters[group]) return;
  selectedFilters[group] = button.dataset.filter;
  updateFilters();
});

filterReset.addEventListener('click', () => {
  selectedFilters.goal = 'all';
  selectedFilters.category = 'all';
  filters.querySelector('[data-filter-group="goal"] [data-filter="all"]').focus();
  updateFilters();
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
