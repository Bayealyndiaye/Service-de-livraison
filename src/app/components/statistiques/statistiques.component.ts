// src/app/components/statistiques/statistiques.component.ts

import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { CommandeService } from '../../services/commande.service';
import { Statistiques } from '../../models/commande.model';

@Component({
  selector: 'app-statistiques',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './statistiques.component.html',
  styleUrls: ['./statistiques.component.css']
})
export class StatistiquesComponent implements OnInit, OnDestroy {
  statistiques: Statistiques = {
    enAttente: 0,
    enCours: 0,
    livrees: 0,
    revenuTotal: 0
  };

  private subscription?: Subscription;

  constructor(private commandeService: CommandeService) {}

  ngOnInit(): void {
    // S'abonner aux changements de commandes
    this.subscription = this.commandeService.commandes$.subscribe(() => {
      this.updateStatistiques();
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  updateStatistiques(): void {
    this.statistiques = this.commandeService.getStatistiques();
  }

  formatPrix(prix: number): string {
    return new Intl.NumberFormat('fr-FR').format(prix);
  }
}