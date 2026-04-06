# 🚀 Guide d'Intégration React - MonClickAndCollect

## 📋 Étapes d'Installation

### 1. Installer React Router

Dans votre terminal, dans le dossier `frontend`:

```bash
npm install react-router-dom
```

### 2. Ajouter Google Fonts

Dans `public/index.html`, ajoutez dans le `<head>`:

```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet">
```

### 3. Mettre à jour tailwind.config.js

Remplacez votre fichier `tailwind.config.js` par:

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#991B1B',
        secondary: '#D4A574',
        accent: '#7C2D12',
        light: '#FFFBEB',
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

### 4. Structure des Fichiers à Créer

Voici la structure finale de votre projet:

```
frontend/
├── public/
│   └── index.html (ajoutez Google Fonts)
├── src/
│   ├── components/
│   │   ├── Header.jsx          ← À créer
│   │   ├── Footer.jsx          ← À créer
│   │   └── ProductCard.jsx     ← À créer
│   ├── pages/
│   │   ├── Home.jsx            ← À créer
│   │   ├── Catalogue.jsx       ← À créer
│   │   ├── Cart.jsx            ← À créer
│   │   └── Checkout.jsx        ← À créer
│   ├── utils/
│   │   ├── products.js         ← Données produits
│   │   └── stores.js           ← Données boutiques
│   ├── App.js                  ← ✅ Déjà créé
│   ├── index.css               ← ✅ Déjà créé
│   └── index.js                ← À modifier
```

### 5. Modifier src/index.js

Remplacez le contenu par:

```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

### 6. Créer les Fichiers de Données

#### `src/utils/products.js`

```javascript
export const products = [
    {
        id: 1,
        name: "Rideau Velours Émeraude",
        category: "rideaux",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&h=800&fit=crop",
        description: "Rideau en velours premium, occultant",
        colors: ["vert", "bleu"],
        material: "velours",
        badge: "new"
    },
    // ... ajouter les 23 autres produits du fichier catalogue.js
];
```

#### `src/utils/stores.js`

```javascript
export const stores = [
    {
        id: 1,
        name: "Boutique Paris Centre",
        address: "12 Rue de Rivoli, 75001 Paris",
        phone: "01 42 36 54 78",
        hours: "Lun-Sam: 10h-19h"
    },
    {
        id: 2,
        name: "Boutique Paris Marais",
        address: "45 Rue des Francs Bourgeois, 75004 Paris",
        phone: "01 48 87 23 45",
        hours: "Lun-Sam: 10h-19h"
    },
    {
        id: 3,
        name: "Boutique Lyon",
        address: "8 Rue de la République, 69002 Lyon",
        phone: "04 78 42 31 56",
        hours: "Lun-Sam: 10h-19h"
    },
    {
        id: 4,
        name: "Boutique Marseille",
        address: "25 Rue Paradis, 13001 Marseille",
        phone: "04 91 54 78 90",
        hours: "Lun-Sam: 10h-19h"
    }
];

export const timeSlots = [
    { time: "10:00", label: "10h00 - 11h00" },
    { time: "11:00", label: "11h00 - 12h00" },
    { time: "12:00", label: "12h00 - 13h00" },
    { time: "14:00", label: "14h00 - 15h00" },
    { time: "15:00", label: "15h00 - 16h00" },
    { time: "16:00", label: "16h00 - 17h00" },
    { time: "17:00", label: "17h00 - 18h00" },
    { time: "18:00", label: "18h00 - 19h00" }
];
```

## 🎯 Fichiers Déjà Créés

✅ **src/index.css** - Tous les styles avec la palette Bordeaux & Beige
✅ **src/App.js** - Router configuré avec toutes les routes

## 📝 Prochaines Étapes

Je vais maintenant créer pour vous les composants React manquants:

1. **Header.jsx** - En-tête réutilisable
2. **Footer.jsx** - Pied de page
3. **Home.jsx** - Page d'accueil
4. **Catalogue.jsx** - Page catalogue avec filtres
5. **Cart.jsx** - Page panier Click & Collect  
6. **Checkout.jsx** - Page de finalisation

## 🚀 Lancer le Projet

Une fois tous les fichiers en place:

```bash
cd frontend
npm start
```

Le site s'ouvrira sur `http://localhost:3000`

## 🎨 Palette de Couleurs

- **Bordeaux**: `#991B1B`
- **Beige doré**: `#D4A574`
- **Bordeaux foncé**: `#7C2D12`
- **Ivoire**: `#FFFBEB`

## ❓ Besoin d'aide ?

Si vous avez des erreurs:
1. Vérifiez que `react-router-dom` est installé
2. Vérifiez que Google Fonts est dans index.html
3. Vérifiez la structure des dossiers

Voulez-vous que je crée maintenant les composants React manquants ?
