# Sito Pian Barucci

Sito statico in HTML, CSS e TypeScript, compilato con Vite.

## Prima volta

1. Installa Node.js LTS (versione 22.12 o successiva) da https://nodejs.org
2. Copia il video originale della fototrappola in `public/video/fototrappola.mp4`
3. Apri il terminale in questa cartella ed esegui `npm install`

## Comandi

- `npm run dev`: anteprima dal vivo mentre modifichi i file
- `npm run build`: controlla il TypeScript e crea il sito finito in `dist/`
- `npm run preview`: mostra il sito finito

Aprire `index.html` con un doppio clic non funziona: serve uno di questi comandi.

## Dove si trova cosa

```
index.html              Home
soggiorna.html          La casa
design-lab.html         Salopette ricamate e video del ricamo
chi-siamo.html          La storia
src/styles/style.css    Stile di tutto il sito (colori in alto, in :root)
src/ts/main.ts          Avvia le parti interattive
src/ts/components/      Menu, shop, video, reel, galleria, calendario
src/ts/data/            Prodotti, reel, foto delle stanze, contatti
src/ts/lib/             Funzioni di supporto
public/img, video       Foto e video
public/llm.txt          Descrizione del sito per le intelligenze artificiali
public/llms.txt         Copia identica: è il nome cercato per convenzione
dist/                   Sito finito, creato da npm run build
```

Barra in alto, menu e piè di pagina sono ripetuti nelle quattro pagine HTML: se ne cambi uno, cambia anche gli altri.
Se cambi `llm.txt`, copia le modifiche anche in `llms.txt`.

## Pubblicare su GitHub Pages

1. Crea un repository su GitHub e caricaci questa cartella, sul ramo `main`
2. In Settings > Pages scegli "GitHub Actions" come Source
3. Nella stessa pagina scrivi `pianbarucci.com` in Custom domain
4. Dal fornitore del dominio imposta i DNS come indicato da GitHub: https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site

Da quel momento ogni caricamento su `main` ripubblica il sito.

## Diritti

- Codice: tutti i diritti riservati, vedi [LICENSE](LICENSE)
- Immagini, video, testi e logo: vedi [COPYRIGHT-IMMAGINI.md](COPYRIGHT-IMMAGINI.md)
