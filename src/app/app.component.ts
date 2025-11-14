// src/app/app.component.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormulaireComponent } from './components/formulaire/formulaire.component';
import { StatistiquesComponent } from './components/statistiques/statistiques.component';
import { ListeCommandesComponent } from './components/liste-commandes/liste-commandes.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormulaireComponent,
    StatistiquesComponent,
    ListeCommandesComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Service de Livraison Express';
}