// Los enlaces siguen disponibles si el navegador no ejecuta JavaScript.
const filters = document.querySelector('#filtros');
const search = document.querySelector('#buscar');
const empty = document.querySelector('.empty');
const total = document.querySelector('#total');
const statusText = document.querySelector('#estado');

function normalize(text) {
  return text.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

const projects = Array.from(document.querySelectorAll('.project'), card => ({
  card,
  text: normalize(card.textContent).replace(/\s+/g, ' ')
}));

function update() {
  const type = filters.querySelector('[aria-pressed="true"]').dataset.type;
  const query = normalize(search.value).split(/\s+/);
  let count = 0;
  for (const {card, text} of projects) {
    const matchesType = type === 'todos' || type === card.dataset.type;
    card.hidden = !matchesType || !query.every(word => text.includes(word));
    if (!card.hidden) count++;
  }
  total.textContent = count;
  statusText.textContent = count === 1 ? '1 proyecto' : count + ' proyectos';
  empty.hidden = count !== 0;
}

function selectType(selected) {
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', button === selected);
  }
  update();
}

for (const button of filters.children) {
  button.addEventListener('click', () => selectType(button));
}
search.addEventListener('input', update);
empty.querySelector('button').addEventListener('click', () => {
  search.value = '';
  selectType(filters.firstElementChild);
  search.focus();
});
filters.hidden = false;
search.parentElement.hidden = false;
window.addEventListener('pageshow', update);
