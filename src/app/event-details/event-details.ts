import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EventItem } from '../event-item';
import { EVENTS } from '../events-data';

@Component({
  selector: 'app-event-details',
  imports: [DatePipe, CurrencyPipe, RouterLink],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
})
export class EventDetails implements OnInit {
  private route = inject(ActivatedRoute);
  event = signal<EventItem | undefined>(undefined);

  ngOnInit() {
    const id = Number(this.route.snapshot.params['id']); // l'id de l'adresse
    this.event.set(EVENTS.find((e) => e.id === id));
  }
}
