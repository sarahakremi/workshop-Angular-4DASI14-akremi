import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../Models/conference';
import { ConferenceDetails } from '../conference-details/conference-details';
import { Confservice } from '../../Services/confservice';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, DatePipe, UpperCasePipe, ConferenceDetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css'
})
export class ConferenceList {
  service = inject(Confservice);
  conferences: Conference[] = this.service.listConfs;

  // Texte de recherche (lié à l'input avec [(ngModel)])
  searchText = signal('');

  // Id de la conférence sélectionnée
  selectedId = signal<number | null>(null);

  // Conférences à venir + filtrées par titre
  filteredConferences = computed(() => {
    const today = new Date();
    const search = this.searchText().toLowerCase();
    return this.conferences.filter(
      c => c.date >= today && c.title.toLowerCase().includes(search)
    );
  });

  // Conférence sélectionnée (envoyée à l'enfant ConferenceDetails)
  selectedConference = computed(
    () => this.conferences.find(c => c.id === this.selectedId()) ?? null
  );

  selectConference(c: Conference) {
    this.selectedId.set(c.id);
  }

  placesRestantes(c: Conference): number {
    return c.maxParticipants - c.nbParticipants;
  }

  buttonColor(c: Conference): string {
    const places = this.placesRestantes(c);
    if (places === 0) return 'red';
    if (places < 10) return 'orange';
    return 'green';
  }

  // Appelée par le bouton de la liste ET par l'événement (inscrire) de l'enfant
  inscrire(c: Conference) {
    if (this.placesRestantes(c) === 0) return;
    c.nbParticipants++;
  }
}
