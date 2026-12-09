# RestoGo - Gestion des commandes d'un restaurant

Application React pour gérer la carte d'un restaurant, les tables, la prise de commande, l'addition et le suivi de la cuisine.

Projet de synthèse du module React JS - ISTA Temara.

## Équipe

| Membre | Responsabilité |
|---|---|
| Haitam | Intégration API (Axios) et commandes : `ordersSlice`, `OrderBuilder`, `OrderLine`, `BillModal`, `closeOrder` |
| Alae | Carte : `dishesSlice`, `MenuManager`,`tablesSlice`, `MenuManager` , `DishCard`, `DishForm`, `TableGrid` |
| Salmane | Tables, écran cuisine et rapport : `Navbar`, `Loader` ,`KitchenScreen`, `DailyReport`, `ErrorMessage` |

## Fonctionnalités

- **Commandes** : créer, consulter, modifier et annuler une commande
- **Addition** : calcul automatique du total, clôture de la commande et libération de la table
- **Carte** : CRUD des plats avec image, catégorie et disponibilité
- **Tables** : ajout, suppression (avec confirmation) et changement d'état (libre / occupée)
- **Accueil** : tableau de bord (commandes ouvertes, tables libres, recette du jour)
- **Cuisine** : suivi des commandes en préparation
- **Rapport** : recette de la journée et plats les plus vendus
- Page 404 et interface responsive

## Technologies

- React (Vite)
- Redux Toolkit et react-redux
- React Router (`react-router-dom`)
- Axios
- json-server (API simulée)
- CSS (`src/style.css`)

## Installation

### 1. Cloner le projet

```bash
git clone <url-du-depot>
cd restogo
```

### 2. Installer les dépendances

```bash
npm install
```

Si json-server n'est pas installé :

```bash
npm install json-server@0.17.4
```

### 3. Lancer l'API (terminal 1)

```bash
npx json-server --watch db.json --port 3001
```

L'API est disponible sur `http://localhost:3001`.

### 4. Lancer l'application (terminal 2)

```bash
npm run dev
```

L'application est disponible sur `http://localhost:5173`.

## Pages

| URL | Page |
|---|---|
| `/` | Accueil (tableau de bord) |
| `/orders` | Commandes ouvertes |
| `/orders/new` | Nouvelle commande |
| `/orders/:id` | Détail d'une commande et addition |
| `/orders/:id/edit` | Modifier une commande |
| `/tables` | Gestion des tables |
| `/menu` | Gestion de la carte |
| `/kitchen` | Écran cuisine |
| `/report` | Rapport du jour |
| `*` | Page 404 |

## Ressources de l'API (`db.json`)

| Ressource | Champs |
|---|---|
| `dishes` | `id`, `nom`, `categorie`, `prix`, `disponible`, `image` |
| `tables` | `id`, `numero`, `places`, `etat` |
| `orders` | `id`, `tableId`, `lignes[{dishId, qte, remarque}]`, `statut`, `total`, `date`, `dateCloture` |

### Valeurs convenues

- Catégories : `entrées`, `plats`, `desserts`, `boissons`
- État d'une table (`etat`) : `libre` ou `occupee` (sans accent)
- Statut d'une commande (`statut`) : `en cours`, `pret` ou `cloturee`

Une commande payée est conservée avec le statut `cloturee` et la date `dateCloture`, pour calculer la recette et les plats les plus vendus.

## Structure du projet

```
src/
├── api/axios.js              Instance Axios (baseURL)
├── app/store.js              configureStore
├── features/
│   ├── orders/               ordersSlice, OrderBuilder, OrderLine
│   ├── dishes/               dishesSlice, MenuManager, DishCard, DishForm
│   └── tables/               tablesSlice, TableGrid
├── components/               Navbar, BillModal
├── pages/                    HomePage, OrdersPage, OrderDetailPage, NotFoundPage
├── App.jsx                   Routes
├── main.jsx                  Provider Redux et BrowserRouter
└── style.css                 Styles
public/images/                Images des plats
```

## Concepts React utilisés

- Composants, props, rendu conditionnel, listes avec `key`
- Hooks : `useState`, `useEffect`, `useReducer` (construction de la commande), `useMemo` (total)
- React Router : routes, paramètres d'URL, navigation programmatique, page 404
- Formulaires contrôlés avec validation
- Axios : instance unique, requêtes GET / POST / PATCH / DELETE, gestion des erreurs
- Redux Toolkit : `configureStore`, `createSlice`, `createAsyncThunk`, `useSelector`, `useDispatch`

## Images des plats

Placez les images dans `public/images/` et renseignez le champ `image` du plat, par exemple `/images/tajine-poulet.jpg`.

## Pistes d'amélioration

- Mode tablette pour les serveurs
- Impression du ticket
- Rafraîchissement automatique de l'écran cuisine avec `setInterval`