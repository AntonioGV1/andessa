import { initCart } from './cart';

initCart();

// Cabecera con fondo al hacer scroll
const hdr = document.getElementById('hdr');
const onScroll = () => hdr?.classList.toggle('is-solid', window.scrollY > 24);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Menú móvil
const menuBtn = document.getElementById('menuBtn') as HTMLButtonElement | null;
const mnav = document.getElementById('mobileNav');
const setMenu = (open: boolean) => {
  if (!menuBtn || !mnav) return;
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  mnav.hidden = !open;
  hdr?.classList.toggle('menu-open', open);
};
menuBtn?.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
mnav?.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
matchMedia('(min-width: 901px)').addEventListener('change', (m) => { if (m.matches) setMenu(false); });

// Catálogo: filtro por categoría + búsqueda + orden (todo sin recargar)
const grid = document.getElementById('shopGrid');
if (grid) {
  const cards = Array.from(grid.querySelectorAll<HTMLElement>('.card'));
  const chips = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
  const search = document.getElementById('shopSearch') as HTMLInputElement | null;
  const sort = document.getElementById('shopSort') as HTMLSelectElement | null;
  const empty = document.getElementById('shopEmpty');
  const count = document.getElementById('shopCount');
  const norm = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  let cat = 'todos';
  const cmp: Record<string, (a: HTMLElement, b: HTMLElement) => number> = {
    orden: (a, b) => Number(a.dataset.order) - Number(b.dataset.order),
    menor: (a, b) => Number(a.dataset.price) - Number(b.dataset.price),
    mayor: (a, b) => Number(b.dataset.price) - Number(a.dataset.price),
    nombre: (a, b) => (a.dataset.name || '').localeCompare(b.dataset.name || '', 'es'),
  };
  const update = () => {
    const q = norm(search?.value.trim() || '');
    let shown = 0;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === cat)));
    [...cards].sort(cmp[sort?.value || 'orden']).forEach((c) => {
      const ok = (cat === 'todos' || c.dataset.cat === cat) && (!q || norm(c.dataset.search || '').includes(q));
      c.hidden = !ok;
      if (ok) shown++;
      grid.append(c);
    });
    if (empty) empty.hidden = shown > 0;
    if (count) count.textContent = shown === 1 ? '1 producto' : `${shown} productos`;
  };
  chips.forEach((c) => c.addEventListener('click', () => { cat = c.dataset.filter!; update(); }));
  search?.addEventListener('input', update);
  sort?.addEventListener('change', update);
  document.getElementById('shopReset')?.addEventListener('click', () => { cat = 'todos'; if (search) search.value = ''; update(); });
  const q = new URLSearchParams(location.search).get('cat');
  if (q && [...chips].some((c) => c.dataset.filter === q)) cat = q;
  update();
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

// Pestañas del producto (Descripción, Beneficios, Ingredientes, Modo de uso)
const tabsEl = document.getElementById('tabs');
if (tabsEl) {
  const tabs = Array.from(tabsEl.querySelectorAll<HTMLButtonElement>('[role=tab]'));
  const select = (t: HTMLButtonElement, focus = false) => {
    tabs.forEach((x) => {
      const on = x === t;
      x.setAttribute('aria-selected', String(on));
      x.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(x.getAttribute('aria-controls')!);
      if (panel) panel.hidden = !on;
    });
    if (focus) t.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      const k = e.key;
      if (k === 'ArrowRight') select(tabs[(i + 1) % tabs.length], true);
      else if (k === 'ArrowLeft') select(tabs[(i - 1 + tabs.length) % tabs.length], true);
    });
  });
}

// Barra de compra en celular: aparece cuando los botones de compra ya quedaron arriba, fuera de la pantalla.
// Se calcula al hacer scroll (y al cargar), así también funciona si la página se recarga a mitad de camino.
const buyBar = document.getElementById('buyBar');
const buyBox = document.querySelector('.buy-box');
if (buyBar && buyBox) {
  document.body.classList.add('has-buybar');
  let ticking = false;
  const check = () => { ticking = false; buyBar.classList.toggle('on', buyBox.getBoundingClientRect().bottom < 0); };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(check); } }, { passive: true });
  check();
}

// Aparición al hacer scroll: solo CSS + IntersectionObserver (sin librerías)
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const targets = document.querySelectorAll<HTMLElement>('[data-reveal], .grid .card');
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
    { rootMargin: '0px 0px -8% 0px' }
  );
  targets.forEach((t) => { t.classList.add('rv'); io.observe(t); });
}