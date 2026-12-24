import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EventItem } from '../event-item';

@Component({
  selector: 'app-event-card',
  imports: [DatePipe, CurrencyPipe, UpperCasePipe, RouterLink],
  templateUrl: './event-card.html',
  styleUrl: './event-card.css',
})
export class EventCard {
  event = input.required<EventItem>(); // reçu du parent
  isFavorite = input(false); // reçu du parent
  toggleFavorite = output<number>(); // envoyé au parent

  onToggle() {
    this.toggleFavorite.emit(this.event().id);
  }
}
