// Datos generales de la marca. Cambia aquí textos que se repiten en todo el sitio.
export const SITE = {
  name: 'Andessa',
  tagline: 'Bienestar desde los Andes',
  currency: 'S/',
  waGreeting: 'Hola Andessa, quiero hacer este pedido:',
};

export const CATEGORIES = [
  { id: 'inmunidad', label: 'Inmunidad y energía', desc: 'Proteína, café funcional y fórmulas para tu día a día.' },
  { id: 'colagenos', label: 'Colágenos', desc: 'Bebidas con colágeno para piel, cabello y articulaciones.' },
  { id: 'figura', label: 'Peso y depuración', desc: 'Té e infusión para tu figura y tu digestión.' },
  { id: 'panetones', label: 'Panetones', desc: 'Panetón de masa madre con ingredientes andinos.' },
] as const;

export const NAV = [
  { href: '/tienda/', label: 'Tienda' },
  { href: '/#nosotros', label: 'Nosotros' },
  { href: '/#como-pedir', label: 'Cómo pedir' },
];
