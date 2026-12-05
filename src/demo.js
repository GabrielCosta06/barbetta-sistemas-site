const form = document.querySelector('.demo-form');
const status = document.querySelector('#demo-status');

form.addEventListener('submit', event => {
  event.preventDefault();
  status.textContent = form.dataset.confirmation;
  form.reset();
});
