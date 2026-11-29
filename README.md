# Andessa · Tienda (prototipo con Astro)

Tienda estática con carrito y pedido por WhatsApp. Mismo estilo que la landing de Mont Panettone
(colores, Big Shoulders Display + Fraunces + Instrument Sans, icono de la montaña, animaciones con GSAP).

## Cómo correrlo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera la carpeta dist/ lista para subir
npm run preview  # prueba el build
```

Requiere Node 22.23 o superior.

## Estructura

```
andessa-tienda/
├─ astro.config.mjs        Configuración de Astro (sitio estático)
├─ package.json
├─ public/                 Archivos que se copian tal cual: favicon e imágenes (public/img)
└─ src/
   ├─ config/
   │  ├─ site.ts           Nombre, moneda, categorías, menú, saludo del mensaje
   │  └─ whatsapp.ts       Número de WhatsApp (ofuscado)
   ├─ content.config.ts    Define los campos que debe tener cada producto
   ├─ content/products/    UN ARCHIVO .json POR PRODUCTO  ← aquí agregas/editas productos
   ├─ layouts/Layout.astro       <head>, cabecera, pie y carrito de todas las páginas
   ├─ components/          Header, Footer, ProductCard, ProductArt, CartDrawer, Marquee, Icon
   ├─ pages/               Cada archivo es una ruta
   │  ├─ index.astro            /
   │  ├─ tienda.astro           /tienda/
   │  └─ producto/[slug].astro  /producto/<nombre>/  (una por cada producto)
   ├─ scripts/
   │  ├─ main.ts           Cabecera, filtros, cantidad
   │  ├─ cart.ts           Carrito (se guarda en el navegador)
   │  ├─ whatsapp.ts       Arma el mensaje y abre WhatsApp
   │  └─ animations.ts     GSAP (letras, parallax, tarjetas, marquee)
   └─ styles/global.css    Colores, tipografías y componentes
```

## Agregar un producto

Copia cualquier archivo de `src/content/products/`, cámbiale el nombre y edita los campos.
Al guardar, aparece en la tienda y se crea su página. Con 10 a 20 productos basta con estos archivos.

- `image`: ruta de la foto en `public/img/` (por ejemplo `"/img/granola.webp"`). Si lo omites, se dibuja una ilustración con los colores de `art`.
- `featured: true` lo muestra en la portada (se usan los primeros 4).
- `order`: posición en la tienda.

## Cambiar el número de WhatsApp

En `src/config/whatsapp.ts` (instrucciones dentro del archivo). El número no está en los enlaces:
se arma solo al tocar "Enviar pedido". Es ofuscación, no seguridad real.

## Siguientes pasos posibles

- Fotos reales de cada producto (webp, 800×800, fondo transparente o liso).
- Textos reales de historia y de cada producto. No incluir afirmaciones de salud sin ficha nutricional.
- Panel para editar productos sin tocar código (Keystatic o Decap CMS), si lo necesitas.
- Pagos en línea (Culqi, Niubiz, Mercado Pago) si más adelante quieres cobrar en la web.
