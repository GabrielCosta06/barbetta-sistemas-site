(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const modelRoute = /(?:^|\/)modelos\/([a-z0-9-]+)(?:\/(?:index\.html)?)?$/;
  const root = document.documentElement;
  let motionChoice;
  let motionButtons = [];

  try {
    motionChoice = sessionStorage.getItem('barbetta-motion');
  } catch {
    // Navigation still works when the browser blocks session storage.
  }

  function updateMotion() {
    const enabled = motionChoice === 'on' || (motionChoice !== 'off' && !reducedMotion.matches);
    root.classList.toggle('motion-opt-in', motionChoice === 'on');
    root.classList.toggle('motion-paused', !enabled);
    for (const button of motionButtons) {
      button.textContent = enabled ? 'Pausar animações' : 'Ativar animações';
    }
  }

  updateMotion();
  reducedMotion.addEventListener('change', updateMotion);

  document.addEventListener('DOMContentLoaded', () => {
    motionButtons = document.querySelectorAll('.motion-toggle');
    for (const button of motionButtons) {
      button.hidden = false;
      button.addEventListener('click', () => {
        motionChoice = root.classList.contains('motion-paused') ? 'on' : 'off';
        try {
          sessionStorage.setItem('barbetta-motion', motionChoice);
        } catch {
          // The current page still honors the user's choice.
        }
        updateMotion();
      });
    }
    updateMotion();
  });

  function prepareImage(transition, activation, useDestination) {
    if (!transition) return;
    if (root.classList.contains('motion-paused')) {
      transition.skipTransition();
      return;
    }
    if (!activation?.from || !activation.entry) return;

    const from = new URL(activation.from.url).pathname.match(modelRoute)?.[1];
    const to = new URL(activation.entry.url).pathname.match(modelRoute)?.[1];
    if ((!from && !to) || (from && to)) return;

    const pageIsModel = useDestination ? to : from;
    const image = pageIsModel
      ? document.querySelector('[data-portal-image]')
      : document.querySelector(`[data-model-id="${from || to}"] .mini-hero img`);
    if (!image || !image.getClientRects().length) return;

    root.classList.add('is-model-transition');
    image.style.viewTransitionName = 'model-photo';
    const clean = () => {
      image.style.removeProperty('view-transition-name');
      root.classList.remove('is-model-transition');
    };
    transition.finished.then(clean, clean);
  }

  window.addEventListener('pageswap', event => {
    prepareImage(event.viewTransition, event.activation, false);
  });
  window.addEventListener('pagereveal', event => {
    prepareImage(event.viewTransition, window.navigation?.activation, true);
  });
})();
