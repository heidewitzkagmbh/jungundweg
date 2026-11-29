const gallery = document.querySelector('.gallery');
const slides = [...gallery.querySelectorAll('.slide')];
let currentSlide = 0;
gallery.querySelector('.gallery-controls').hidden = false;
for (const button of gallery.querySelectorAll('[data-step]')) {
  button.addEventListener('click', () => {
    slides[currentSlide].hidden = true;
    currentSlide = (currentSlide + Number(button.dataset.step) + slides.length) % slides.length;
    slides[currentSlide].hidden = false;
    gallery.querySelector('.image-count').textContent = (currentSlide + 1) + ' / ' + slides.length;
  });
}

for (const offer of document.querySelectorAll('.offer')) {
  const rows = [...offer.querySelectorAll('.dates li')];
  const tools = offer.querySelector('.date-tools');
  const month = tools.querySelector('select');
  const more = offer.querySelector('.more');
  const pageSize = 5;
  let limit = pageSize;

  function renderDates() {
    const matches = rows.filter(row => !month.value || row.dataset.month === month.value);
    const visible = new Set(matches.slice(0, limit));
    for (const row of rows) row.hidden = !visible.has(row);
    tools.querySelector('[role=status]').textContent = visible.size + ' von ' + matches.length + (matches.length === 1 ? ' Termin' : ' Terminen');
    more.hidden = matches.length <= limit;
    more.textContent = 'Weitere ' + Math.min(pageSize, matches.length - visible.size) + ' Termine zeigen';
  }
  month.addEventListener('change', () => { limit = pageSize; renderDates(); });
  more.addEventListener('click', () => {
    const firstNew = rows.filter(row => row.hidden && (!month.value || month.value === row.dataset.month))[0];
    limit += pageSize;
    renderDates();
    firstNew?.querySelector('a')?.focus({preventScroll:true});
  });
  tools.hidden = rows.length <= 1;
  renderDates();
}

function openLinkedOffer() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.matches('details.offer')) target.open = true;
}
window.addEventListener('hashchange', openLinkedOffer);
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  const target = document.getElementById(link.hash.slice(1));
  if (target?.matches('details.offer')) target.open = true;
});
openLinkedOffer();
