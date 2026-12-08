(() => {
  const demo = document.querySelector('[data-inventory-demo]');
  const form = demo.querySelector('[data-inventory-form]');
  const movement = form.elements.namedItem('movement');
  const quantityInput = form.elements.namedItem('quantity');
  const feedback = demo.querySelector('[data-inventory-feedback]');
  const summary = demo.querySelector('[data-inventory-summary]');
  const history = demo.querySelector('[data-stock-history]');
  const emptyHistory = demo.querySelector('[data-stock-empty]');
  const cards = Array.from(demo.querySelectorAll('[data-stock-product]'));
  const changeByMovement = {
    receipt: { total: 1, reserved: 0 },
    sale: { total: -1, reserved: 0 },
    reserve: { total: 0, reserved: 1 },
    release: { total: 0, reserved: -1 },
    fulfill: { total: -1, reserved: -1 },
  };
  let products;

  function renderStock() {
    let needsRestock = 0;
    for (const product of products.values()) {
      const { card, total, reserved, minimum } = product;
      const available = total - reserved;
      const low = available <= minimum;

      card.dataset.stockLevel = available === 0 ? 'empty' : low ? 'low' : 'ok';
      card.querySelector('[data-stock-total]').textContent = total;
      card.querySelector('[data-stock-reserved]').textContent = reserved;
      card.querySelector('[data-stock-available]').textContent = available;
      card.querySelector('[data-stock-status]').textContent =
        available === 0 ? 'Sem saldo disponível' : low ? 'Estoque baixo' : 'Em estoque';
      if (low) needsRestock++;
    }
    summary.textContent = needsRestock === 1
      ? '1 produto para repor'
      : `${needsRestock} produtos para repor`;
  }

  function showFeedback(message, error = false) {
    feedback.toggleAttribute('data-error', error);
    feedback.textContent = message;
  }

  function resetDemo() {
    products = new Map(cards.map(card => [card.dataset.stockProduct, {
      card,
      name: card.querySelector('h3').textContent,
      total: Number(card.dataset.total),
      reserved: Number(card.dataset.reserved),
      minimum: Number(card.dataset.minimum),
    }]));
    form.reset();
    history.replaceChildren();
    emptyHistory.hidden = false;
    renderStock();
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const product = products.get(form.elements.namedItem('product').value);
    const change = changeByMovement[movement.value];
    const quantity = quantityInput.valueAsNumber;
    const total = product.total + quantity * change.total;
    const reserved = product.reserved + quantity * change.reserved;

    if (reserved < 0) {
      showFeedback(`Quantidade acima da reserva. Unidades reservadas de ${product.name}: ${product.reserved}.`, true);
      quantityInput.focus();
      return;
    }
    if (reserved > total) {
      showFeedback(`Saldo insuficiente. Unidades disponíveis de ${product.name}: ${product.total - product.reserved}.`, true);
      quantityInput.focus();
      return;
    }

    product.total = total;
    product.reserved = reserved;
    renderStock();

    const entry = document.createElement('li');
    entry.textContent = `${movement.selectedOptions[0].textContent} · ${product.name} · ${quantity} un.`;
    history.prepend(entry);
    if (history.childElementCount > 5) history.lastElementChild.remove();
    emptyHistory.hidden = true;
    showFeedback(`Movimentação registrada. Saldo disponível de ${product.name}: ${total - reserved}.`);
  });

  demo.querySelector('[data-reset-inventory]').addEventListener('click', () => {
    resetDemo();
    showFeedback('Demonstração reiniciada com os saldos de exemplo.');
  });

  resetDemo();
  document.querySelector('[data-inventory-fallback]').hidden = true;
  demo.hidden = false;
})();
