import { SITE } from '../config/site';
import { openWhatsApp, openContact, type Line, type Info } from './whatsapp';

type Item = Line & { id: string; img: string; bg: string };
const KEY = 'andessa-cart-v1';

const INFO_KEY = 'andessa-info-v1';
let info: Info = {};
try { info = JSON.parse(localStorage.getItem(INFO_KEY) || '{}'); } catch { info = {}; }
let items: Item[] = [];
try { items = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { items = []; }

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T | null;
const money = (n: number) => `${SITE.currency} ${n}`;

function save() { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {} }
let toastT: number | undefined;
function toast(msg: string) {
  const t = $('toast'); if (!t) return;
  t.textContent = msg; t.classList.add('on');
  clearTimeout(toastT); toastT = window.setTimeout(() => t.classList.remove('on'), 1800);
}

export function add(item: Omit<Item, 'qty'>, qty = 1) {
  const f = items.find((i) => i.id === item.id);
  if (f) f.qty += qty; else items.push({ ...item, qty });
  save(); render(); toast(`${item.name} agregado al pedido`);
}
function setQty(id: string, qty: number) {
  items = items.map((i) => (i.id === id ? { ...i, qty } : i)).filter((i) => i.qty > 0);
  save(); render();
}

function el(tag: string, cls?: string, text?: string) {
  const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e;
}

function render() {
  const body = $('cartBody'), foot = $('cartFoot'), count = $('cartCount'), total = $('cartTotal');
  const n = items.reduce((s, i) => s + i.qty, 0);
  if (count) { count.textContent = String(n); count.dataset.n = String(n); }
  // Tienda: marca los productos que ya están en el pedido y actualiza la barra de total
  document.querySelectorAll<HTMLElement>('.card').forEach((card) => {
    const btn = card.querySelector<HTMLElement>('[data-add]');
    const q = items.find((i) => i.id === btn?.dataset.add)?.qty || 0;
    card.classList.toggle('in-cart', q > 0);
    if (btn) btn.dataset.qty = q ? String(q) : '';
  });
  const bar = $('shopBar');
  if (bar) {
    bar.classList.toggle('on', n > 0);
    const bn = $('shopBarN'), bt = $('shopBarTotal');
    if (bn) bn.textContent = n === 1 ? '1 producto' : `${n} productos`;
    if (bt) bt.textContent = money(items.reduce((s, i) => s + i.qty * i.price, 0));
  }
  if (!body || !foot) return;
  body.replaceChildren();
  if (!items.length) {
    const e = el('div', 'cart-empty');
    e.append(el('p', 'accent', 'Tu pedido está vacío'), el('p', undefined, 'Agrega productos desde la tienda y los enviamos juntos por WhatsApp.'));
    const a = el('a', 'btn btn-ghost', 'Ver la tienda') as HTMLAnchorElement; a.href = $('drawer')?.dataset.shop || '/tienda/';
    e.append(a); body.append(e); foot.hidden = true; return;
  }
  foot.hidden = false;
  for (const i of items) {
    const row = el('div', 'cart-line');
    const th = el('div', 'cart-thumb'); th.style.background = i.bg;
    if (i.img) { const im = document.createElement('img'); im.src = i.img; im.alt = ''; th.append(im); }
    const mid = el('div');
    mid.append(el('div', 'cart-name', i.name), el('div', 'cart-meta', `${i.size} · ${money(i.price)}`));
    const q = el('div', 'qty');
    const minus = el('button', undefined, '−') as HTMLButtonElement; minus.type = 'button'; minus.setAttribute('aria-label', 'Quitar uno');
    const plus = el('button', undefined, '+') as HTMLButtonElement; plus.type = 'button'; plus.setAttribute('aria-label', 'Agregar uno');
    minus.onclick = () => setQty(i.id, i.qty - 1); plus.onclick = () => setQty(i.id, i.qty + 1);
    q.append(minus, el('span', undefined, String(i.qty)), plus); mid.append(q);
    const right = el('div');
    right.append(el('div', 'cart-price', money(i.qty * i.price)));
    const rm = el('button', 'cart-remove', 'Quitar') as HTMLButtonElement; rm.type = 'button'; rm.onclick = () => setQty(i.id, 0); right.append(rm);
    row.append(th, mid, right); body.append(row);
  }
  if (total) total.textContent = money(items.reduce((s, i) => s + i.qty * i.price, 0));
}

// Con el carrito abierto, el resto de la página queda inactivo (teclado y lectores de pantalla)
const behind = () => document.querySelectorAll<HTMLElement>('#hdr, #top, .ftr');
let opener: HTMLElement | null = null;
let savedY = 0;
function open() {
  opener = document.activeElement as HTMLElement | null;
  savedY = window.scrollY;
  document.body.classList.add('cart-open');
  $('drawer')?.setAttribute('aria-hidden', 'false');
  behind().forEach((e) => e.setAttribute('inert', ''));
  $('closeCart')?.focus({ preventScroll: true });
}
function close() {
  if (!document.body.classList.contains('cart-open')) return;
  document.body.classList.remove('cart-open');
  $('drawer')?.setAttribute('aria-hidden', 'true');
  behind().forEach((e) => e.removeAttribute('inert'));
  // preventScroll: sin esto el navegador lleva la página hasta el botón que abrió el pedido
  opener?.focus({ preventScroll: true });
  if (Math.abs(window.scrollY - savedY) > 1) window.scrollTo({ top: savedY, behavior: 'instant' as ScrollBehavior });
}

export function initCart() {
  render();
  // Nombre y lugar de entrega: se recuerdan para el próximo pedido
  const nameEl = $('cartName') as HTMLInputElement | null, placeEl = $('cartPlace') as HTMLInputElement | null;
  if (nameEl) nameEl.value = info.name || '';
  if (placeEl) placeEl.value = info.place || '';
  const saveInfo = () => { info = { name: nameEl?.value.trim(), place: placeEl?.value.trim() }; try { localStorage.setItem(INFO_KEY, JSON.stringify(info)); } catch {} };
  nameEl?.addEventListener('input', saveInfo); placeEl?.addEventListener('input', saveInfo);
  $('openCart')?.addEventListener('click', open);
  $('closeCart')?.addEventListener('click', close);
  $('shade')?.addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  // Si el pedido cambia en otra pestaña, esta se actualiza sola
  addEventListener('storage', (e) => { if (e.key === KEY) { try { items = JSON.parse(e.newValue || '[]'); } catch { items = []; } render(); } });
  $('checkout')?.addEventListener('click', () => { if (items.length) openWhatsApp(items, info); });

  document.addEventListener('click', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-add],[data-buy-one],[data-open-cart],[data-wa-contact]');
    if (!t) return;
    if (t.dataset.openCart !== undefined) { open(); return; }
    if (t.dataset.waContact !== undefined) { openContact(); return; }
    const d = t.dataset;
    const qtyEl = document.getElementById('pdpQty');
    const qty = qtyEl ? Math.max(1, parseInt(qtyEl.textContent || '1', 10)) : 1;
    const base = { id: (d.add || d.buyOne)!, name: d.name!, price: Number(d.price), size: d.size!, img: d.img || '', bg: d.bg || '#EDCDB0' };
    if (d.buyOne !== undefined) openWhatsApp([{ ...base, qty }], info);
    else add(base, qty);
  });
}
