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
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const motionToggle = document.querySelector('.motion-toggle');
const root = document.documentElement;
let requestedFilter = filterButtons[0];
let filterTransition;

function motionIsReduced() {
  return reducedMotion.matches && !root.classList.contains('motion-opt-in');
}

function updateMotionToggle() {
  motionToggle.hidden = !reducedMotion.matches;
  motionToggle.textContent = motionIsReduced() ? 'Ativar animações' : 'Desativar animações';
}

motionToggle.addEventListener('click', () => {
  const enabled = root.classList.toggle('motion-opt-in');
  try {
    sessionStorage.setItem('barbetta-motion', enabled ? 'on' : 'off');
  } catch {
    // The current page still honors the user's choice.
  }
  updateMotionToggle();
});
reducedMotion.addEventListener('change', updateMotionToggle);
updateMotionToggle();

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

  if (motionIsReduced() || !document.startViewTransition) {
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

const heroArt = document.querySelector('.hero-art');
const finePointer = window.matchMedia('(any-hover: hover) and (any-pointer: fine)');
let sceneFrame = 0;

heroArt.addEventListener('pointermove', event => {
  if (event.pointerType === 'touch' || !finePointer.matches || motionIsReduced()) return;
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

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-entered');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.08 });
  document.querySelectorAll('[data-enter]').forEach(element => observer.observe(element));
}
