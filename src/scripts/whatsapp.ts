import { WA_K } from '../config/whatsapp';
import { SITE } from '../config/site';

// El número solo se arma en el instante del clic; nunca está escrito en el HTML ni en los enlaces.
function number(): string {
  return atob(WA_K.join('')).split('').reverse().join('');
}

export type Line = { name: string; qty: number; price: number; size: string };

export function buildMessage(lines: Line[]): string {
  const rows = lines.map((l) => `• ${l.qty} × ${l.name} (${l.size}) — ${SITE.currency} ${l.qty * l.price}`);
  const total = lines.reduce((s, l) => s + l.qty * l.price, 0);
  return [SITE.waGreeting, '', ...rows, '', `Total estimado: ${SITE.currency} ${total}`, '¿Me confirman disponibilidad y la entrega?'].join('\n');
}

export function openWhatsApp(lines: Line[]) {
  const url = `https://wa.me/${number()}?text=${encodeURIComponent(buildMessage(lines))}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}
