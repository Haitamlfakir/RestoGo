# RestoGo

Application web de gestion des commandes d'un restaurant, réalisée avec React pour le projet de synthèse du module React JS — ISTA Temara.

Les principales pages et fonctionnalités sont implémentées dans `HomePage.jsx`, `OrdersPage.jsx`, `OrderBuilder.jsx`, `OrderDetailPage.jsx`, `MenuManager.jsx`, `TableGrid.jsx`, `KitchenPage.jsx` et `ReportsPage.jsx`.

## Captures d'écran

| `home.png` | `tables.png` |
|---|---|
| ![home.png](docs/screenshots/home.png) | ![tables.png](docs/screenshots/tables.png) |

| `order-bill.png` | `kitchen.png` |
|---|---|
| ![order-bill.png](docs/screenshots/order-bill.png) | ![kitchen.png](docs/screenshots/kitchen.png) |

| `daily-report.png` |
|---|
| ![daily-report.png](docs/screenshots/daily-report.png) |

## Équipe et contributions

Voici un aperçu des principales contributions de chaque membre au projet. Certaines tâches ont été réalisées en collaboration.

| Membre | Contributions principales |
|---|---|
| **Haitam** | Configuration de l'API (`axios.js`), mise en place de l'application et de Redux (`App.jsx`, `main.jsx`, `store.js`), `HomePage.jsx`, `NotFoundPage.jsx` et le cycle de vie des commandes (`OrdersPage.jsx`, `OrderBuilder.jsx`, `OrderLine.jsx`, `OrderDetailPage.jsx`, `orderSlice.js`, `BillModal.jsx`). |
| **Alae** | Réalisation du CRUD des plats (`MenuManager.jsx`, `DishForm.jsx`, `DishCard.jsx`, `dishesSlice.js`) et du module de tables (`TableGrid.jsx`, `tablesSlice.js`), avec leur intégration dans `App.jsx` et `store.js`. |
| **Salmane** | `KitchenPage.jsx`, `KitchenScreen.jsx`, `ReportsPage.jsx`, `DailyReport.jsx`, le hook personnalisé `usePolling.js`, les composants partagés `Navbar.jsx`, `Loader.jsx` et `ErrorMessage.jsx`, l'utilitaire `date.js` ainsi que les styles CSS Modules de l'application. |

## Fonctionnalités

- **`MenuManager.jsx`**, **`DishForm.jsx`**, **`DishCard.jsx`** : consulter, ajouter, modifier et supprimer des plats, filtrer par catégorie et gérer leur disponibilité.
- **`dishesSlice.js`** : définir les catégories prédéfinies — `entrées`, `plats`, `desserts` et `boissons` — utilisées dans le champ `categorie`. L'API ne contient pas de ressource `categories` séparée.
- **`TableGrid.jsx`** et **`tablesSlice.js`** : ajouter et supprimer des tables, et basculer leur état entre `libre` et `occupee`.
- **`OrderBuilder.jsx`**, **`OrderDetailPage.jsx`**, **`OrderLine.jsx`** et **`orderSlice.js`** : créer une commande par table, choisir les plats et quantités, ajouter des remarques, recalculer le total, consulter et modifier une commande.
- **`OrderDetailPage.jsx`** et **`orderSlice.js`** : annuler une commande ouverte, la supprimer et libérer sa table.
- **`BillModal.jsx`** et **`OrderDetailPage.jsx`** : afficher les lignes et le total, clôturer une commande et libérer la table, puis imprimer le ticket.
- **`KitchenPage.jsx`** et **`KitchenScreen.jsx`** : suivre les commandes en préparation et les marquer comme prêtes. La file se rafraîchit automatiquement toutes les cinq secondes.
- **`HomePage.jsx`** : consulter le nombre de commandes ouvertes, les tables libres et la recette du jour.
- **`ReportsPage.jsx`** et **`DailyReport.jsx`** : choisir une date et voir la recette, les commandes clôturées et les plats les plus vendus.
- **`App.module.css`** et **`BillModal.jsx`** : adapter l'interface aux tablettes et imprimer le ticket.
- **`App.jsx`** et **`NotFoundPage.jsx`** : configurer React Router et la page 404.

## Technologies

- React et Vite
- Redux Toolkit et React Redux
- React Router (`react-router-dom`)
- Axios (instance partagée configurée dans `src/api/axios.js`)
- JSON Server pour l'API REST simulée
- CSS Modules et feuille de style globale

## Prérequis

- Node.js et npm

## Installation et lancement

1. Cloner le dépôt et installer les dépendances :

   ```bash
   git clone https://github.com/Haitamlfakir/RestoGo.git
   cd RestoGo
   npm install
   ```

2. Dans un premier terminal, lancer l'API simulée :

   ```bash
   npx json-server --watch db.json --port 3001
   ```

   L'API est disponible à l'adresse `http://localhost:3001`.

3. Dans un second terminal, lancer l'application :

   ```bash
   npm run dev
   ```

   Vite affiche l'adresse locale de l'application, généralement `http://localhost:5173`.

`json-server` est déjà déclaré dans les dépendances du projet. Aucune installation séparée n'est nécessaire.

### Commandes utiles

```bash
npm run build   # créer le build de production
npm run lint    # lancer ESLint
```

## Routes définies dans `App.jsx`

| URL | Fichier |
|---|---|
| `/` | `HomePage.jsx` |
| `/orders` | `OrdersPage.jsx` |
| `/orders/new` | `OrderBuilder.jsx` |
| `/orders/:id` | `OrderDetailPage.jsx` |
| `/orders/:id/edit` | `OrderBuilder.jsx` |
| `/tables` | `TableGrid.jsx` |
| `/menu` | `MenuManager.jsx` |
| `/kitchen` | `KitchenPage.jsx` et `KitchenScreen.jsx` |
| `/reports` | `ReportsPage.jsx` et `DailyReport.jsx` |
| Toute autre URL | `NotFoundPage.jsx` |

## API et données de test

Les données de démonstration sont dans `db.json`. Les trois ressources contiennent au moins dix enregistrements chacune : 19 plats, 10 tables et 12 commandes.

| Ressource | Champs principaux |
|---|---|
| `dishes` | `id`, `nom`, `categorie`, `prix`, `disponible`, `image` |
| `tables` | `id`, `numero`, `places`, `etat` |
| `orders` | `id`, `tableId`, `lignes` (`dishId`, `qte`, `remarque`), `statut`, `total`, `date`, `dateCloture` |

Valeurs utilisées par l'application :

- Catégories : `entrées`, `plats`, `desserts`, `boissons`
- État d'une table : `libre` ou `occupee`
- Statut d'une commande : `en cours`, `prete` ou `cloturee`

Une annulation supprime la commande. Une clôture conserve la commande avec le statut `cloturee` et sa date de clôture pour alimenter le rapport.

## Structure du projet

```text
RestoGo/
├── db.json
├── docs/
│   └── screenshots/
│       ├── home.png
│       ├── tables.png
│       ├── order-bill.png
│       ├── kitchen.png
│       └── daily-report.png
├── public/
│   └── images/
└── src/
    ├── api/
    │   └── axios.js
    ├── app/
    │   └── store.js
    ├── components/
    │   ├── BillModal.jsx
    │   ├── ErrorMessage.jsx
    │   ├── Loader.jsx
    │   └── Navbar.jsx
    ├── features/
    │   ├── dishes/
    │   │   ├── DishCard.jsx
    │   │   ├── DishForm.jsx
    │   │   ├── MenuManager.jsx
    │   │   └── dishesSlice.js
    │   ├── kitchen/
    │   │   └── KitchenScreen.jsx
    │   ├── orders/
    │   │   ├── OrderBuilder.jsx
    │   │   ├── OrderLine.jsx
    │   │   └── orderSlice.js
    │   ├── reports/
    │   │   └── DailyReport.jsx
    │   └── tables/
    │       ├── TableGrid.jsx
    │       └── tablesSlice.js
    ├── hooks/
    │   └── usePolling.js
    ├── pages/
    │   ├── HomePage.jsx
    │   ├── KitchenPage.jsx
    │   ├── NotFoundPage.jsx
    │   ├── OrderDetailPage.jsx
    │   ├── OrdersPage.jsx
    │   └── ReportsPage.jsx
    ├── styles/
    │   └── Shared.module.css
    ├── utils/
    │   └── date.js
    ├── App.jsx
    ├── App.module.css
    ├── index.css
    └── main.jsx
```

## Concepts React mis en pratique

- Composants réutilisables, props, listes avec `key` et rendu conditionnel
- Hooks : `useState`, `useEffect`, `useReducer`, `useMemo` et le hook personnalisé `usePolling`
- React Router : routes, paramètres d'URL, navigation et page 404
- Formulaires contrôlés avec validation
- Axios : requêtes `GET`, `POST`, `PATCH` et `DELETE`, avec états de chargement et erreurs
- Redux Toolkit : `configureStore`, `createSlice`, `createAsyncThunk`, `useSelector` et `useDispatch`

## Images des plats

Les images des plats sont stockées dans `public/images/`. Le champ `image` de `db.json` utilise leur chemin public, par exemple `/images/tajine-poulet.jpg`.
