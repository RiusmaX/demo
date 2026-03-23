# Spécification Technique - FunnyMugs

## 1. Vue d'Ensemble
**FunnyMugs** est une boutique en ligne spécialisée dans la vente de mugs drôles, originaux et personnalisables. 
L'objectif est d'offrir une expérience utilisateur (UX) fluide, dynamique et "premium", incitant à l'achat impulsif grâce à un design soigné et des micro-animations.

---

## 2. Pile Technique (Tech Stack)

| Composant | Technologie | Justification |
| :--- | :--- | :--- |
| **Framework** | **Next.js 14+ / 15** | App Router, SSR/Static Generation pour le SEO, API Routes. |
| **Langage** | **TypeScript** | Sécurité du typage, autocomplétion, maintenabilité. |
| **Styles** | **Tailwind CSS** | Développement rapide, v4 utility-first, responsive. |
| **Animations**| **Framer Motion** | Micro-interactions fluides, transitions de page. |
| **3D (Bonus)**| **Spline / Three.js**| Pour la visualisation 3D du mug (personnalisation). |
| **Validation**| **Zod** | Validation des formulaires (personnalisation). |

---

## 3. Skills Agentic Identifiés & Activés (Importation mentale)

Pour la réalisation de ce projet, les compétences (Skills) suivantes sont mobilisées et intégrées au contexte de l'agent :

1.  🟢 **`nextjs-app-router-patterns`** : Pour l'architecture des routes, du routing et du fetching de données (Server Components).
2.  🟢 **`tailwind-patterns`** : Pour l'implémentation d'un design system fluide et responsive.
3.  🟢 **`frontend-design`** : Pour garantir une esthétique "vibrante" et non-générique (Glassmorphism, Gradients).
4.  🟢 **`antigravity-design-expert`** : Pour ajouter la touche immersive et spatiale nécessaire au "Wow Effect".
5.  🟢 **`zod-validation-expert`** : Pour la validation stricte des champs de personnalisation (textes sur mugs).
6.  🟢 **`seo-fundamentals`** : Pour optimiser le référencement naturel dès la conception.
7.  🟢 **`payment-integration`** : (Anticipation) Pour la future intégration de Stripe.

---

## 4. Architecture de l'Information & Routes

| Route | Composant Clé | Description |
| :--- | :--- | :--- |
| `/` | **Page d'Accueil** | Hero Banner vibrante, Grid de produits (Mugs), Filtres dynamiques. |
| `/products/[id]`| **Fiche Produit** | Zoom Image, Sélecteur de quantité, **Champ de personnalisation** (Preview). |
| `/cart` | **Panier (Drawer/Modal)**| Récapitulatif, Ajustement des quantités, Bouton Checkout (Stripe). |
| `/checkout` | **Paiement** | Formulaire sécurisé, Intégration bancaire. |

---

## 5. Guide de Design (Vibe & UI)

*   **Palette de Couleurs** : Combinaison de couleurs vibrantes (Neon/Electric) avec un mode sombre élégant. Gradients subtils.
*   **Effet** : Glassmorphism sur les modales et le header.
*   **Micro-animations** : Hover effects sur les cartes produits, animation de l'ajout au panier.
*   **Typographie** : Moderne (ex: Outfit ou Inter via Google Fonts).

---

## 6. Prochaines Étapes (Phase d'Exécution)

1.  **Initialisation du projet Next.js** dans le workspace.
2.  **Configuration de Tailwind** (Fichier de config, thèmes).
3.  **Création du Composant Layout** (Header, Footer).
4.  **Création de la page d'accueil** (Cards des produits statiques pour démo).
5.  **Ajout de Framer Motion** pour le dynamisme.
