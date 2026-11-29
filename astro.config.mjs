import { defineConfig } from 'astro/config';

// Sitio 100 % estático: se genera HTML y casi nada de JavaScript.
export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  // Los archivos generados van a /assets/ (algunos hosts no aceptan carpetas que empiezan con guion bajo)
  build: { inlineStylesheets: 'auto', assets: 'assets' },
});
