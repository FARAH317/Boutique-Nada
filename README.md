# Nada Boutique — Frontend caftans de haute couture

Prototype frontend ultra premium pour une maison spécialisée **exclusivement dans le caftan**.
Frontend complet, **sans backend** (données simulées) — projet séparé d'ABELA Collection.

## Stack

React 19 · Vite · TypeScript · Tailwind CSS v4 · Framer Motion · React Router · React Query ·
Axios (prêt à l'emploi) · Zustand (persisté en localStorage) · Lucide Icons + React Icons ·
Swiper (avis clients) · React Hook Form + Yup.

## Démarrer le projet

```bash
npm install
npm run dev
```

Puis ouvrez http://localhost:5173

Build de production :

```bash
npm run build
npm run preview
```

## Pages livrées

- **Accueil** — hero cinématique plein écran, particules dorées, parallax, bande signature, nouveautés, bande éditoriale, avis clients (slider Swiper)
- **Catalogue** — filtres (prix, taille, couleur, promo, dispo), recherche, tri (popularité/prix/nouveautés), infinite scroll, quick view
- **Fiche produit** — galerie avec zoom, couleurs/tailles, guide des tailles (modal), composition, avis, partage, produits similaires, récemment consultés
- **Lookbook** — galerie immersive en grille magazine avec lightbox plein écran
- **Panier** — quantités, suppression, code promo, calcul automatique
- **Checkout** — **stepper 4 étapes** (Adresse → Livraison → Paiement → Confirmation), validé avec React Hook Form + Yup
- **Connexion / Inscription / Mot de passe oublié**
- **Espace membre** — commandes, adresses, notifications
- **Favoris**
- **À propos**, **Contact** (avec carte + WhatsApp/Facebook/Instagram), **FAQ**, **Conditions générales**, **Politique de confidentialité**
- **404**

## Catalogue produit

⚠️ **Le site ne vend que des caftans** — aucune autre catégorie (pas de robes, abayas, bijoux, accessoires...).

16 vraies photos de caftans (fournies) forment un catalogue de 16 pièces uniques, chacune avec :
nom, description, prix, promotion éventuelle, couleurs, tailles (S à XXL), guide des tailles,
composition, note et avis clients. C'est un choix volontaire de catalogue réaliste (une vraie photo
par produit) plutôt que de dupliquer les photos pour atteindre artificiellement ~100 produits.

Codes promo de test : `NADA10`, `BIENVENUE` (−10%).
Pour tester l'espace membre : n'importe quel email/mot de passe (≥ 6 caractères) fonctionne (mock).

## Identité visuelle

Palais oriental, marbre, dorures satinées — palette blanc cassé / ivoire / champagne / or / bordeaux
profond / vert émeraude / noir élégant. Typographies Playfair Display (titres), Cormorant Garamond
(citations/accents italiques), Poppins (corps de texte). Navbar transparente devenant "glass" (flou +
fond clair) au scroll. Micro-interactions : hover premium, glow doré, particules animées dans le hero,
trait doré qui se dessine sous le titre.

## Prochaines étapes (non incluses ici)

- **Backend** (API REST) pour produits, commandes, utilisateurs, panier, wishlist
- **Panel admin** (CRUD produits, promotions, commandes, statistiques)
- Remplacement des services mock dans `src/lib` et `src/store` par de vrais appels Axios/React Query
- Élargir le catalogue avec davantage de vraies photos si besoin de plus de 16 pièces

## Notes techniques

- Panier, favoris, récemment consultés et authentification sont persistés en `localStorage` via Zustand (`persist`)
- Tailwind v4 configuré via `@tailwindcss/vite` — tokens dans `src/index.css` avec `@theme`
- Les 16 photos réelles sont dans `src/assets/products/`
