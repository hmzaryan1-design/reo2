# Riad El Omor — Official Website

Version corrigée pour Vercel.

## Pourquoi cette version corrige le build

Tailwind est verrouillé en v3.4.17 afin d'être compatible avec la configuration PostCSS classique :

```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

## Déploiement Vercel

1. Remplacer les anciens fichiers du repository GitHub par ceux de ce dossier.
2. Commit / Push.
3. Retourner sur Vercel.
4. Cliquer sur Redeploy.

Réglages Vercel :
- Framework Preset : Vite
- Build Command : npm run build
- Output Directory : dist
- Install Command : npm install

## À remplacer avant présentation finale

Dans `src/App.jsx` :
- numéro WhatsApp
- email booking
- lien EPK
- photos officielles de Riad
