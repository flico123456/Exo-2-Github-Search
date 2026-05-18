# Github Search

React + TypeScript + Vite, pas de dépendances externes.

## Installation

```bash
npm install
npm run dev
npm test
```

## Ce que j'ai fait

Recherche en temps réel sur l'API GitHub avec debounce pour éviter de spammer des requêtes à chaque frappe. J'utilise AbortController pour annuler la requête précédente si l'utilisateur tape plus vite que la réponse, ça évite les conflits.

Un mode edit permet de sélectionner des cartes pour les dupliquer ou les supprimer. J'ai utilisé `crypto.randomUUID()` comme clé unique sur chaque carte pour gérer les doublons sans collision de keys React.

Les tests ont été faits et couvrent le hook de debounce ainsi que les cas limites de l’API.
