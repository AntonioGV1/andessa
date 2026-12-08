import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada producto es un archivo en src/content/products/. Si falta un campo, el build avisa.
const products = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/products' }),
  schema: z.object({
    name: z.string(),
    category: z.enum(['inmunidad', 'colagenos', 'figura', 'panetones']),
    price: z.number(),
    size: z.string(),
    short: z.string(),
    description: z.string(),
    ingredients: z.array(z.string()),
    // Pestañas de la página de producto. "usage" es opcional: si no lo pones, la pestaña no aparece (ej. panetones).
    benefits: z.array(z.string()).default([]),
    usage: z.array(z.string()).default([]),
    // Presentaciones con otro precio (opcional). La primera es la que se muestra por defecto.
    variants: z.array(z.object({ label: z.string(), price: z.number(), size: z.string() })).default([]),
    tag: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    // Imagen real (en /public/img). Si no hay, se dibuja una ilustración con "art".
    image: z.string().optional(),
    art: z.object({
      kind: z.enum(['bag', 'box', 'jar', 'tin']),
      bg: z.string(),
      main: z.string(),
      accent: z.string(),
    }),
  }),
});

export const collections = { products };
