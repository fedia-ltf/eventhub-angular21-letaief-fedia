# EventHub

Mini-projet Angular 21 - Fedia Letaief - 4DAS_i4 (ESPRIT)

EventHub est une petite application qui affiche les événements d'une association étudiante. On peut voir la liste, choisir une catégorie, ouvrir les détails et ajouter des favoris. Il n'y a pas d'API, les données sont dans le code.

## Versions utilisées

- Angular 21.2
- Angular CLI 21.2
- TypeScript 5.9
- Node.js 22 ou plus récent

## Installation et lancement

```bash
git clone https://github.com/fedia-ltf/eventhub-angular21-letaief-fedia.git
cd eventhub-angular21-letaief-fedia
npm install
ng serve
```

Puis ouvrir http://localhost:4200

## Les composants

- **App** : le composant racine. Il affiche le menu et la page demandée.
- **Header** : le titre et le menu.
- **EventList** (parent) : affiche la liste, le filtre et le nombre de favoris.
- **EventCard** (enfant) : affiche un événement. Il prévient le parent quand on clique sur le bouton favoris.
- **EventDetails** : lit l'id dans l'adresse et affiche l'événement.
- **About** : présente l'application. Elle est chargée seulement quand on l'ouvre.
- **NotFound** : s'affiche si l'adresse n'existe pas.

## Les autres fichiers

- `event-item.ts` : la forme d'un événement
- `events-data.ts` : les 6 événements
- `favorites.ts` : garde les favoris quand on change de page

## Ce qui est fait

- Liste des événements, avec un message si elle est vide
- Filtre par catégorie
- Ajouter et retirer des favoris, avec un compteur
- Page de détails, avec un message si l'id n'existe pas
- Page À propos en lazy loading
- Affichage sur ordinateur et sur téléphone

## Captures d'écran

La liste :

![La liste](captures/liste.png)

Les détails :

![Les détails](captures/details.png)

Sur téléphone :

![Sur téléphone](captures/telephone.png)
