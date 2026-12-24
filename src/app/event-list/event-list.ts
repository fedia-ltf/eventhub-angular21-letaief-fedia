import { Component, computed, inject, signal } from '@angular/core';
import { EventCard } from '../event-card/event-card';
import { EventItem } from '../event-item';
import { EVENTS } from '../events-data';
import { Favorites } from '../favorites';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  categories = ['Tous', 'Atelier', 'Conférence', 'Sport', 'Rencontre', 'Favoris'];
  events = signal<EventItem[]>(EVENTS);
  selectedCategory = signal('Tous');
  favorites = inject(Favorites).ids;
  favoritesCount = computed(() => this.favorites().length);

  // les événements à afficher selon le filtre
  filteredEvents = computed(() => {
    const category = this.selectedCategory();
    if (category === 'Tous') {
      return this.events();
    }
    if (category === 'Favoris') {
      return this.events().filter((e) => this.favorites().includes(e.id));
    }
    return this.events().filter((e) => e.category === category);
  });

  onToggleFavorite(id: number) {
    if (this.favorites().includes(id)) {
      this.favorites.update((list) => list.filter((x) => x !== id)); // retirer
    } else {
      this.favorites.update((list) => [...list, id]); // ajouter
    }
  }
}
