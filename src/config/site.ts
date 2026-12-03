// Datos generales de la marca. Cambia aquí textos que se repiten en todo el sitio.
export const SITE = {
  name: 'Andessa',
  tagline: 'Bienestar desde los Andes',
  currency: 'S/',
  waGreeting: 'Hola Andessa, quiero hacer este pedido:',
};

export const CATEGORIES = [
  { id: 'panetones', label: 'Panetones' },
  { id: 'bebidas', label: 'Bebidas' },
  { id: 'infusiones', label: 'Infusiones' },
] as const;

export const NAV = [
  { href: '/tienda/', label: 'Tienda' },
  { href: '/#nosotros', label: 'Nosotros' },
  { href: '/#como-pedir', label: 'Cómo pedir' },
];
