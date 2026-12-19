import { defineConfig } from 'astro/config';

// Site statique : chaque page devient un fichier .html (boutique.html, contact.html...),
// ce qui garde exactement les mêmes adresses qu'avant sur Netlify.
export default defineConfig({
  site: 'https://nextleveldev.fr',
  output: 'static',
  build: { format: 'file' },
  compressHTML: false,
});
