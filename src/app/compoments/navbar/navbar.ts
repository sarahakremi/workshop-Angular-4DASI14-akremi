
import { Component, inject } from '@angular/core';
import { Confservice } from '../../Services/confservice';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  service = inject(Confservice);
  length=this.service.size();

  links = [
    { name: 'Accueil', path: '/' },
    { name: 'Profil', path: '/profil' },
    { name: 'Conférences', path: '/conference-list' },
    { name: 'Amis', path: '/amis' },
    { name: 'Notifications', path: '/notifications' },
    { name: 'Détail', path: '/detail' }
  ];

  selectedLink = 'Accueil';

  selectLink(name: string) {
    this.selectedLink = name;
  }
}
