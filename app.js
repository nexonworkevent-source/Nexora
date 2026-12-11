const dialog = document.querySelector('#enquiry');
const form = document.querySelector('#brief');
const feedback = form.querySelector('.feedback');
const giftFields = document.querySelector('#gift-fields');
let projectContext = '';
function updateBrief() {
  const isGift = form.elements.service.value === 'Gifts & gifting';
  document.querySelector('#dialog-title').textContent = isGift ? 'Request a gift quote' : 'Start a project.';
  document.querySelector('#brief-help').textContent = isGift && projectContext
    ? 'Your selection: ' + projectContext + '. Add your order details below.'
    : 'Tell us a little about your idea, then send your enquiry by WhatsApp or email.';
  giftFields.hidden = !isGift;
  giftFields.disabled = !isGift;
  form.elements.idea.required = !isGift;
  document.querySelector('#notes-label').textContent = isGift ? 'Branding or delivery notes (optional)' : 'Tell us about your project';
  form.elements.idea.placeholder = isGift ? 'Logo, colours or delivery address preferences' : 'What do you have in mind? Include any dates or budget.';
  if (isGift) {
    const today = new Date();
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    form.elements.delivery.min = today.toISOString().slice(0, 10);
  }
}
form.elements.service.addEventListener('change', () => { projectContext = ''; updateBrief(); });
form.elements.occasion.addEventListener('change', () => { projectContext = ''; updateBrief(); });
document.querySelectorAll('.launch').forEach(button => {
  button.addEventListener('click', () => {
    const preview = document.getElementById('gift-preview');
    if (preview.open) preview.close();
    if (button.dataset.service) form.elements.service.value = button.dataset.service;
    projectContext = button.dataset.context || '';
    if (button.dataset.occasion) form.elements.occasion.value = button.dataset.occasion;
    updateBrief();
    feedback.textContent = '';
    dialog.showModal();
  });
});
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const values = new FormData(form);
  const lines = ['Hi NEXORA, I’m ' + values.get('name').trim() + '.', '', 'Service: ' + values.get('service'), 'City: ' + values.get('city')];
  if (projectContext) lines.push('Project: ' + projectContext);
  if (values.has('occasion')) {
    lines.push('Occasion: ' + values.get('occasion'), 'Quantity: ' + values.get('quantity'), 'Budget per gift: ₹' + values.get('budget'), 'Delivery date: ' + values.get('delivery'));
  }
  const notes = values.get('idea').trim();
  if (notes) lines.push('', notes);
  const message = lines.join('\n');
  if (event.submitter?.value === 'email') {
    location.href = 'mailto:nexon.event.work@gmail.com?subject=' + encodeURIComponent('Project enquiry — ' + values.get('service')) + '&body=' + encodeURIComponent(message);
    feedback.textContent = 'Send your draft from your email app, or email nexon.event.work@gmail.com directly.';
  } else {
    window.open('https://wa.me/919156580807?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
    feedback.textContent = 'Send your message in WhatsApp to complete the enquiry.';
  }
});
const panelButtons = [...document.querySelectorAll('[data-panel]')];
function showPanel(id) {
  panelButtons.forEach(button => {
    const active = button.dataset.panel === id;
    document.getElementById(button.dataset.panel).hidden = !active;
    button.setAttribute('aria-pressed', String(active));
  });
}
panelButtons.forEach(button => button.addEventListener('click', () => showPanel(button.dataset.panel)));
document.querySelectorAll('[data-open-panel]').forEach(button => button.addEventListener('click', () => {
  showPanel(button.dataset.openPanel);
  panelButtons.find(item => item.dataset.panel === button.dataset.openPanel).focus();
}));
const screens = [...document.querySelectorAll('[data-screen]')];
screens.forEach(button => button.addEventListener('click', () => {
  screens.forEach(other => {
    const active = other === button;
    document.getElementById(other.dataset.screen).hidden = !active;
    other.setAttribute('aria-pressed', String(active));
  });
}));
document.getElementById('demo-rsvp')?.addEventListener('submit', event => {
  event.preventDefault();
  const attendance = new FormData(event.currentTarget).get('attendance');
  document.querySelector('.rsvp-result').textContent = 'Demo response: ' + attendance + '.';
});
panelButtons.forEach(button => button.addEventListener('click', () => {
  if (button.dataset.panel !== 'social-campaign') document.querySelector('.reel video').pause();
}));
