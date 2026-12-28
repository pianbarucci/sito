import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const page = (file: string) => fileURLToPath(new URL(file, import.meta.url));

export default defineConfig({
  // Percorsi relativi: il sito funziona sia su pianbarucci.com sia su nome.github.io/repository.
  base: './',
  build: {
    rollupOptions: {
      // Una nuova pagina HTML va aggiunta anche qui.
      input: {
        home: page('./index.html'),
        soggiorna: page('./soggiorna.html'),
        designLab: page('./design-lab.html'),
        chiSiamo: page('./chi-siamo.html'),
      },
    },
  },
});
