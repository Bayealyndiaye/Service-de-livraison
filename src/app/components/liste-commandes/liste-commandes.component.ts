// src/app/components/liste-commandes/liste-commandes.component.ts

import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { CommandeService } from '../../services/commande.service';
import { Commande } from '../../models/commande.model';

@Component({
  selector: 'app-liste-commandes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './liste-commandes.component.html',
  styleUrls: ['./liste-commandes.component.css']
})
export class ListeCommandesComponent implements OnInit, OnDestroy {
  commandes: Commande[] = [];
  commandesFiltrees: Commande[] = [];
  filtreActif: string = 'toutes';

  filtres = [
    { valeur: 'toutes', label: 'Toutes' },
    { valeur: 'en_attente', label: '⏳ En attente' },
    { valeur: 'en_cours', label: '🚚 En cours' },
    { valeur: 'livree', label: '✅ Livrées' },
    { valeur: 'annulee', label: '❌ Annulées' }
  ];

  private subscription?: Subscription;

  constructor(private commandeService: CommandeService) {
    console.log('🔍 ListeCommandesComponent - Constructor appelé');
  }

  ngOnInit(): void {
    console.log('🔍 ListeCommandesComponent - ngOnInit appelé');
    
    this.subscription = this.commandeService.commandes$.subscribe(commandes => {
      console.log('📋 Commandes reçues:', commandes);
      this.commandes = commandes;
      this.appliquerFiltre();
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  changerFiltre(filtre: string): void {
    console.log('🔍 Changement de filtre:', filtre);
    this.filtreActif = filtre;
    this.appliquerFiltre();
  }

  appliquerFiltre(): void {
    if (this.filtreActif === 'toutes') {
      this.commandesFiltrees = this.commandes;
    } else {
      this.commandesFiltrees = this.commandes.filter(
        c => c.statut === this.filtreActif
      );
    }
    console.log('📊 Commandes filtrées:', this.commandesFiltrees);
  }

  demarrerLivraison(id: number): void {
    console.log('🚀 Démarrage livraison:', id);
    this.commandeService.changerStatut(id, 'en_cours');
  }

  marquerLivree(id: number): void {
    if (confirm('Confirmer que cette commande a été livrée ?')) {
      console.log('✅ Marquée livrée:', id);
      this.commandeService.changerStatut(id, 'livree');
    }
  }

  annulerCommande(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir annuler cette commande ?')) {
      console.log('❌ Commande annulée:', id);
      this.commandeService.changerStatut(id, 'annulee');
    }
  }

  supprimerCommande(id: number): void {
    if (confirm('⚠️ Supprimer définitivement cette commande ? Cette action est irréversible.')) {
      console.log('🗑️ Commande supprimée:', id);
      this.commandeService.supprimerCommande(id);
    }
  }

  getStatutLabel(statut: string): string {
    const labels: Record<string, string> = {
      'en_attente': 'En attente',
      'en_cours': 'En cours',
      'livree': 'Livrée',
      'annulee': 'Annulée'
    };
    return labels[statut] || statut;
  }

  getStatutIcon(statut: string): string {
    const icons: Record<string, string> = {
      'en_attente': '⏳',
      'en_cours': '🚚',
      'livree': '✅',
      'annulee': '❌'
    };
    return icons[statut] || '📦';
  }
}