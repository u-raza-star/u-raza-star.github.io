/* ===== YOUR CONTACT DETAILS: change only these three lines ===== */
const SITE = {
  whatsapp: '',                      // digits with country code, no + or spaces, e.g. '923001234567'
  phoneShown: 'WhatsApp coming soon',     // the number as visitors should read it
  email: 'sales@sialton.com'
};
/* ================================================================ */

const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

$$('[data-email]').forEach(el => el.textContent = SITE.email);
$$('[data-phone]').forEach(el => el.textContent = SITE.phoneShown);
$$('[data-mailto]').forEach(el => el.href = 'mailto:' + SITE.email);

// Floating button: opens WhatsApp once a number is set, the quote form until then
const wa = document.querySelector('.wa');
if (SITE.whatsapp) { wa.style.display='flex'; wa.href = 'https://wa.me/' + SITE.whatsapp; wa.target = '_blank'; wa.rel = 'noopener'; }

// Menu
const menu = $('menu'), menuBtn = $('menuBtn'), drop = menu.querySelector('details');
function setMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
  if (!open) drop.open = false;
}
menuBtn.addEventListener('click', e => { e.stopPropagation(); setMenu(!menu.classList.contains('open')); });
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('click', e => { if (!drop.contains(e.target) && !menu.classList.contains('open')) drop.open = false; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
window.matchMedia('(min-width:880px)').addEventListener('change', () => setMenu(false));

// Buttons that ask about one design
$$('.ask').forEach(b => b.addEventListener('click', e => {
  e.preventDefault();
  $('product').value = b.dataset.product;
  if (b.dataset.sample && !$('details').value) $('details').value = 'I would like to see a sample first.';
  $('quote').scrollIntoView();
}));

// Sliding rows
$$('[data-rail]').forEach(b => b.addEventListener('click', () => {
  const rail = b.closest('.railbox').querySelector('.rail');
  rail.scrollBy({ left: b.dataset.rail * rail.clientWidth * .8, behavior: 'smooth' });
}));
function railArrows() {
  $$('.railbox').forEach(box => {
    const rail = box.querySelector('.rail');
    box.querySelector('.arrows').hidden = rail.scrollWidth <= rail.clientWidth + 2;
  });
}
railArrows();
window.addEventListener('resize', railArrows);

// Product pictures: front/back and enlarge
const main = document.querySelector('.zoomable');
$$('.thumbs button').forEach(t => t.addEventListener('click', () => {
  const img = main.querySelector('img');
  img.src = main.dataset.src = t.dataset.src;
  img.alt = t.dataset.alt;
  $$('.thumbs button').forEach(x => x.setAttribute('aria-pressed', x === t));
}));
const zoom = $('zoom');
if (zoom) {
  const big = zoom.querySelector('img');
  main.addEventListener('click', () => {
    big.src = main.dataset.src; big.alt = main.querySelector('img').alt; big.className = ''; zoom.showModal();
  });
  big.addEventListener('click', () => big.classList.toggle('big'));
  $('zclose').addEventListener('click', () => zoom.close());
}

if (!SITE.whatsapp) $$('[data-copy="phone"]').forEach(b=>b.hidden=true);
// Copy helpers
function copyText(text, ok, fail) {
  const p = navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject();
  p.then(ok).catch(fail);
}
$$('.copybtn').forEach(b => b.addEventListener('click', () => {
  const label = b.textContent, el = b.parentElement.querySelector('p');
  copyText(el.textContent,
    () => { b.textContent = 'Copied'; setTimeout(() => b.textContent = label, 1600); },
    () => { getSelection().selectAllChildren(el); b.textContent = 'Press and hold to copy'; });
}));

// Quote form: writes a message on this device; nothing is sent from the website
if ($('form')) {
  $('form').addEventListener('submit', e => {
    e.preventDefault();
    const rows = [['Name', 'name'], ['Club / brand', 'club'], ['Country', 'country'], ['Product', 'product'], ['Quantity', 'qty'], ['Details', 'details']];
    const text = 'Hello Sialton, I would like a quote.\n' + rows.filter(r => $(r[1]).value.trim()).map(r => r[0] + ': ' + $(r[1]).value.trim()).join('\n');
    $('msg').value = text;
    $('out').hidden = false;
    $('mail').href = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent('Quote request') + '&body=' + encodeURIComponent(text);
    if (SITE.whatsapp) { $('wsp').hidden = false; $('wsp').href = 'https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent(text); }
    $('out').scrollIntoView();
  });
  $('copy').addEventListener('click', () => copyText($('msg').value,
    () => $('status').textContent = 'Copied. Send it to ' + SITE.email + (SITE.whatsapp ? ' or on WhatsApp.' : '.'),
    () => { $('msg').select(); $('status').textContent = 'Press and hold the text to copy it.'; }));
}

// Keep the floating button from covering the form
if ($('quote') && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => wa.classList.toggle('away', e.isIntersecting), { rootMargin: '0px 0px -30% 0px' }).observe($('quote'));
}
