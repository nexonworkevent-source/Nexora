const preview = document.querySelector('#gift-preview');
const products = [...document.querySelectorAll('.product')];
products.forEach(card => {
  card.querySelector('.product-open').addEventListener('click', () => {
    const item = card.dataset;
    const image = preview.querySelector('#gift-image');
    image.src = 'assets/' + item.image + '.webp';
    image.alt = card.querySelector('img').alt;
    for (const [selector, value] of Object.entries({
      '#gift-name': item.title, '#gift-kind': item.occasion, '#gift-description': item.description,
      '#gift-items': item.items, '#gift-custom': item.custom
    })) preview.querySelector(selector).textContent = value;
    const quote = preview.querySelector('#gift-quote');
    quote.dataset.context = item.title;
    quote.dataset.occasion = item.formoccasion;
    preview.showModal();
  });
});
preview.querySelector('.detail-close').addEventListener('click', () => preview.close());
const grid = document.querySelector('#all-gifts');
if (grid) {
  const keyword = document.querySelector('#gift-search');
  const occasion = document.querySelector('#occasion');
  const recipient = document.querySelector('#recipient');
  const sorting = document.querySelector('#sorting');
  const clear = document.querySelector('#clear');
  function filter() {
    const query = keyword.value.trim().toLowerCase();
    let count = 0;
    const ordered = [...products];
    if (sorting.value !== 'featured') {
      ordered.sort((a,b) => a.dataset.title.localeCompare(b.dataset.title) * (sorting.value === 'az' ? 1 : -1));
    }
    for (const card of ordered) {
      const item = card.dataset;
      const matches = [item.title, item.items, item.occasion, item.description, item.recipients, item.formoccasion].join(' ').toLowerCase().includes(query);
      card.hidden = !(matches && (!occasion.value || item.occasion === occasion.value) && (!recipient.value || item.recipients.split(',').includes(recipient.value)));
      grid.append(card);
      if (!card.hidden) count++;
    }
    document.querySelector('#results').textContent = count + (count === 1 ? ' gift idea' : ' gift ideas');
    document.querySelector('#empty').hidden = count > 0;
    clear.hidden = !(keyword.value || occasion.value || recipient.value || sorting.value !== 'featured');
  }
  keyword.addEventListener('input', filter);
  [occasion, recipient, sorting].forEach(control => control.addEventListener('change', filter));
  clear.addEventListener('click', () => {
    keyword.value = occasion.value = recipient.value = '';
    sorting.value = 'featured';
    filter();
    keyword.focus();
  });
}
