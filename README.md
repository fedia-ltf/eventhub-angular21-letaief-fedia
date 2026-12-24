# EventHub

Mini-projet Angular 21. Fedia Letaief, 4DAS_i4 (ESPRIT).

EventHub présente les événements d'une association étudiante. On peut voir la liste, filtrer par catégorie, ouvrir les détails d'un événement et garder ses favoris. Il n'y a pas d'API : les données sont dans le code TypeScript.

## Versions utilisées

- Angular 21.2
- Angular CLI 21.2
- TypeScript 5.9
- Node.js 22

## Installation et lancement

```bash
git clone https://github.com/fedia-ltf/eventhub-angular21-letaief-fedia.git
cd eventhub-angular21-letaief-fedia
npm install
ng serve
```

Puis ouvrir http://localhost:4200

## Composants

| Composant | Rôle |
| --- | --- |
| `App` | Composant racine. Il affiche le `Header` et la page choisie avec `<router-outlet>`. |
| `Header` | Affiche le titre et le menu. Le lien de la page ouverte est mis en évidence. |
| `EventList` | Le parent. Il garde la liste, la catégorie choisie et met à jour les favoris. |
| `EventCard` | L'enfant. Il reçoit un événement avec `input()` et prévient le parent avec `output()` quand on clique sur les favoris. |
| `EventDetails` | Lit l'id dans l'adresse et affiche l'événement, ou un message s'il n'existe pas. |
| `About` | Présente l'application. Elle est chargée seulement quand on l'ouvre. |
| `NotFound` | S'affiche quand l'adresse n'existe pas. |

Autres fichiers :

- `event-item.ts` : la forme d'un événement (interface)
- `events-data.ts` : les 6 événements, dans un fichier à part car `EventList` et `EventDetails` en ont besoin
- `favorites.ts` : un petit service qui garde les favoris quand on change de page

## Routes

| Adresse | Page |
| --- | --- |
| `/` | redirigée vers `/events` |
| `/events` | liste des événements |
| `/events/:id` | détails d'un événement |
| `/about` | présentation, en lazy loading avec `loadComponent()` |
| `**` | page introuvable |

## Fonctionnalités réalisées

- Liste avec `@for`, et message avec `@empty` si elle est vide
- Pipes `date`, `currency` et `uppercase`
- Ajout et retrait des favoris, avec un compteur
- Filtre par catégorie, et filtre « Favoris »
- Lien actif dans le menu
- Affichage adapté à l'ordinateur et au téléphone

## Captures d'écran

### Liste des événements

![Liste des événements](captures/liste.png)

### Détails d'un événement

![Détails d'un événement](captures/details.png)

### Sur téléphone

![Affichage sur téléphone](captures/telephone.png)
