import { Injectable, signal } from '@angular/core';

// garde les favoris quand on change de page
@Injectable({ providedIn: 'root' })
export class Favorites {
  ids = signal<number[]>([]);
}
