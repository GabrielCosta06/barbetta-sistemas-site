(() => {
  const demo = document.querySelector('[data-orders-demo]');
  const form = demo.querySelector('[data-order-form]');
  const template = demo.querySelector('[data-order-card]');
  const summary = demo.querySelector('[data-pending-orders]');
  const status = demo.querySelector('[data-order-status]');
  const columns = Array.from(demo.querySelectorAll('[data-order-stage]'));
  const nextStage = {
    received: { id: 'preparing', label: 'Em preparo', action: 'Iniciar preparo' },
    preparing: { id: 'ready', label: 'Pronto', action: 'Marcar como pronto' },
  };
  const sampleOrders = [
    { id: 21, item: 'Hambúrguer da casa', quantity: 2, channel: 'WhatsApp', stage: 'received' },
    { id: 20, item: 'Prato do dia', quantity: 1, channel: 'Salão', stage: 'preparing' },
    { id: 19, item: 'Porção de batatas', quantity: 1, channel: 'Balcão', stage: 'ready' },
  ];
  let orders;
  let nextNumber;

  function render(focusedOrder) {
    const pending = orders.filter(order => order.stage !== 'ready').length;
    summary.textContent = pending === 1 ? '1 pedido em aberto' : `${pending} pedidos em aberto`;
    let focusTarget;

    for (const column of columns) {
      const stage = column.dataset.orderStage;
      const list = column.querySelector('[data-order-list]');
      const stageOrders = orders.filter(order => order.stage === stage);
      column.querySelector('[data-order-count]').textContent = stageOrders.length;
      list.replaceChildren();

      if (!stageOrders.length) {
        const empty = document.createElement('p');
        empty.className = 'orders-empty';
        empty.textContent = 'Nenhum pedido nesta etapa.';
        list.append(empty);
      }

      for (const order of stageOrders) {
        const card = template.content.firstElementChild.cloneNode(true);
        const number = String(order.id).padStart(3, '0');
        card.querySelector('[data-order-label]').textContent = `Pedido ${number}`;
        card.querySelector('[data-order-item]').textContent = `${order.quantity} × ${order.item}`;
        card.querySelector('[data-order-channel]').textContent = order.channel;
        const action = card.querySelector('[data-advance-order]');
        const next = nextStage[order.stage];
        action.hidden = !next;

        if (next) {
          action.textContent = next.action;
          action.setAttribute('aria-label', `${next.action} do pedido ${number}`);
          action.addEventListener('click', () => {
            order.stage = next.id;
            render(order.id);
            status.textContent = `Pedido ${number} movido para ${next.label}.`;
          });
        }

        list.append(card);
        if (order.id === focusedOrder) focusTarget = next ? action : card;
      }
    }

    focusTarget?.focus();
  }

  function resetDemo() {
    orders = sampleOrders.map(order => ({ ...order }));
    nextNumber = 22;
    form.reset();
    render();
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(form);
    const id = nextNumber++;
    orders.unshift({
      id,
      item: fields.get('item'),
      quantity: fields.get('quantity'),
      channel: fields.get('channel'),
      stage: 'received',
    });
    render();
    status.textContent = `Pedido ${String(id).padStart(3, '0')} adicionado em Recebido.`;
    form.elements.namedItem('item').focus();
  });

  demo.querySelector('[data-reset-orders]').addEventListener('click', () => {
    resetDemo();
    status.textContent = 'Demonstração reiniciada com os pedidos de exemplo.';
  });

  resetDemo();
  document.querySelector('[data-orders-fallback]').hidden = true;
  demo.hidden = false;
})();
