import { initCart } from './cart';

initCart();

// Cabecera con fondo al hacer scroll
const hdr = document.getElementById('hdr');
const onScroll = () => hdr?.classList.toggle('is-solid', window.scrollY > 24);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Filtros del catálogo (sin recargar)
const chips = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
if (chips.length) {
  const cards = document.querySelectorAll<HTMLElement>('.grid .card');
  const apply = (f: string) => {
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === f)));
    cards.forEach((c) => { c.hidden = f !== 'todos' && c.dataset.cat !== f; });
  };
  chips.forEach((c) => c.addEventListener('click', () => apply(c.dataset.filter!)));
  const q = new URLSearchParams(location.search).get('cat');
  if (q) apply(q);
}

// Cantidad en la página de producto
const qtyEl = document.getElementById('pdpQty');
document.querySelectorAll<HTMLButtonElement>('[data-qty]').forEach((b) =>
  b.addEventListener('click', () => {
    if (!qtyEl) return;
    const n = Math.min(20, Math.max(1, parseInt(qtyEl.textContent || '1', 10) + Number(b.dataset.qty)));
    qtyEl.textContent = String(n);
  })
);

// Aparición al hacer scroll: solo CSS + IntersectionObserver (sin librerías)
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const targets = document.querySelectorAll<HTMLElement>('[data-reveal], .grid .card');
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
    { rootMargin: '0px 0px -8% 0px' }
  );
  targets.forEach((t) => { t.classList.add('rv'); io.observe(t); });
}
