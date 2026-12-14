# FanBase Ghibli

Application React qui consomme l'API [Studio Ghibli](https://ghibliapi.vercel.app).

## Fonctionnalités

- Barre de navigation avec `NavLink` (lien actif + `aria-current="page"`)
- Liste des films : service dédié (`src/services/ghibliApi.js`), 3 états (chargement, erreur, succès), `key` par id, tri
- Fiche détail : `useParams`, film inexistant renvoie la page 404
- Recherche par titre et filtre par réalisateur : formulaires contrôlés avec `label`
- Route `*` pour les pages inconnues (404)

## Lancer le projet

```
npm install
npm run dev
```
