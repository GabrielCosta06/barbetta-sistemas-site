(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const modelRoute = /(?:^|\/)modelos\/([a-z0-9-]+)(?:\/(?:index\.html)?)?$/;

  try {
    if (sessionStorage.getItem('barbetta-motion') === 'on') {
      document.documentElement.classList.add('motion-opt-in');
    }
  } catch {
    // Navigation still works when the browser blocks session storage.
  }

  function prepareImage(transition, activation, useDestination) {
    if (!transition) return;
    if (reducedMotion.matches && !document.documentElement.classList.contains('motion-opt-in')) {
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

    const root = document.documentElement;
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
