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
  events = signal<EventItem[]>(EVENTS);
  favorites = inject(Favorites).ids;
  favoritesCount = computed(() => this.favorites().length);

  onToggleFavorite(id: number) {
    if (this.favorites().includes(id)) {
      this.favorites.update((list) => list.filter((x) => x !== id)); // retirer
    } else {
      this.favorites.update((list) => [...list, id]); // ajouter
    }
  }
}
