# FanBase - Rick and Morty

Projet final React : une petite application pour découvrir les personnages de Rick and Morty.

API utilisée : https://rickandmortyapi.com

## Lancer le projet

```bash
npm install
npm run dev
```

## Fonctionnalités

- **Barre de navigation** : `NavLink`, le lien actif est mis en couleur (classe `active`) et a `aria-current="page"`.
- **Liste des personnages** : les appels à l'API sont dans `src/services/characterService.js`. La liste gère les 3 états (chargement, erreur, liste vide), chaque carte a une `key`, et il y a une pagination.
- **Fiche détail** : `/personnages/:id`, l'id est récupéré avec `useParams`. Si le personnage n'existe pas, un message d'erreur s'affiche. Les routes inconnues affichent une page 404.
- **Recherche et filtre** : recherche par nom et filtre par statut, avec des formulaires contrôlés et des `<label>`.

## Structure

```
src/
  components/   NavBar, CharacterCard, SearchForm, Loader, ErrorMessage
  pages/        HomePage, CharacterListPage, CharacterDetailPage, NotFoundPage
  services/     characterService.js
```
