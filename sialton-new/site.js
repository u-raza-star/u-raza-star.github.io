// Put the WhatsApp number here, digits only with country code, e.g. 923001234567
const WHATSAPP = '';
const $ = id => document.getElementById(id);
const menu = $('menu'), menuBtn = $('menuBtn');
menuBtn.onclick = () => menuBtn.setAttribute('aria-expanded', menu.classList.toggle('open'));
menu.addEventListener('click', e => {
  if (e.target.closest('a')) { menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); menu.querySelector('details').open = false; }
});
if (WHATSAPP) {
  const wa = document.querySelector('.wa');
  wa.href = 'https://wa.me/' + WHATSAPP; wa.textContent = 'WhatsApp us'; wa.target = '_blank';
}
document.querySelectorAll('.ask').forEach(b => b.addEventListener('click', e => {
  e.preventDefault();
  $('product').value = b.dataset.product;
  if (b.dataset.sample && !$('details').value) $('details').value = 'I would like to see a sample first.';
  $('quote').scrollIntoView();
}));
const zoom = $('zoom');
if (zoom) {
  const img = zoom.querySelector('img');
  document.querySelectorAll('.zoomable').forEach(b => b.onclick = () => {
    img.src = b.dataset.src; img.alt = b.querySelector('img').alt; img.className = ''; zoom.showModal();
  });
  img.onclick = () => img.classList.toggle('big');
  $('zclose').onclick = () => zoom.close();
}
if ($('form')) {
  $('form').onsubmit = e => {
    e.preventDefault();
    const rows = [['Name','name'],['Club / brand','club'],['Country','country'],['Product','product'],['Quantity','qty'],['Details','details']];
    const text = 'Hello Sialton, I would like a quote.\n' + rows.filter(r => $(r[1]).value.trim()).map(r => r[0] + ': ' + $(r[1]).value.trim()).join('\n');
    $('msg').value = text; $('out').hidden = false;
    $('mail').href = 'mailto:sales@example.com?subject=Quote%20request&body=' + encodeURIComponent(text);
    if (WHATSAPP) { $('wsp').hidden = false; $('wsp').href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text); }
    $('out').scrollIntoView();
  };
  $('copy').onclick = () => navigator.clipboard.writeText($('msg').value)
    .then(() => $('status').textContent = 'Copied. Send it to sales@example.com.')
    .catch(() => { $('msg').select(); $('status').textContent = 'Press and hold the text to copy it.'; });
}
