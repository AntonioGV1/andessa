import { WA_K } from '../config/whatsapp';
import { SITE } from '../config/site';

// El número solo se arma en el instante del clic; nunca está escrito en el HTML ni en los enlaces.
function number(): string {
  return atob(WA_K.join('')).split('').reverse().join('');
}

export type Line = { name: string; qty: number; price: number; size: string };

export type Info = { name?: string; place?: string };

export function buildMessage(lines: Line[], info: Info = {}): string {
  const rows = lines.map((l) => `• ${l.qty} × ${l.name} (${l.size}) — ${SITE.currency} ${l.qty * l.price}`);
  const total = lines.reduce((s, l) => s + l.qty * l.price, 0);
  const who = [info.name && `Nombre: ${info.name}`, info.place && `Entrega en: ${info.place}`].filter(Boolean) as string[];
  return [SITE.waGreeting, '', ...rows, '', `Total estimado: ${SITE.currency} ${total}`, ...(who.length ? ['', ...who] : []), '', '¿Me confirman disponibilidad y la entrega?'].join('\n');
}

export function openWhatsApp(lines: Line[], info: Info = {}) {
  const url = `https://wa.me/${number()}?text=${encodeURIComponent(buildMessage(lines, info))}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function openContact() {
  const text = `Hola ${SITE.name}, quisiera más información sobre sus productos.`;
  window.open(`https://wa.me/${number()}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
}
