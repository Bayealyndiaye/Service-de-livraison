// src/app/services/commande.service.ts

import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Commande, Statistiques } from '../models/commande.model';

@Injectable({
  providedIn: 'root'
})
export class CommandeService {
  private readonly STORAGE_KEY = 'commandes_livraison';
  private commandesSubject = new BehaviorSubject<Commande[]>([]);
  public commandes$: Observable<Commande[]> = this.commandesSubject.asObservable();

  constructor() {
    this.chargerCommandes();
  }

  /**
   * Récupère toutes les commandes
   */
  getCommandes(): Commande[] {
    return this.commandesSubject.value;
  }

  /**
   * Récupère une commande par son ID
   */
  getCommandeById(id: number): Commande | undefined {
    return this.commandesSubject.value.find(c => c.id === id);
  }

  /**
   * Ajoute une nouvelle commande
   */
  ajouterCommande(commande: Omit<Commande, 'id' | 'dateCreation' | 'statut'>): void {
    const nouvelleCommande: Commande = {
      ...commande,
      id: Date.now(),
      statut: 'en_attente',
      dateCreation: new Date()
    };

    const commandes = [nouvelleCommande, ...this.commandesSubject.value];
    this.updateCommandes(commandes);
  }

  /**
   * Met à jour le statut d'une commande
   */
  changerStatut(id: number, nouveauStatut: Commande['statut']): void {
    const commandes = this.commandesSubject.value.map(commande => {
      if (commande.id === id) {
        const commandeModifiee = { ...commande, statut: nouveauStatut };
        
        // Assigner automatiquement un livreur quand on démarre la livraison
        if (nouveauStatut === 'en_cours' && !commandeModifiee.livreur) {
          commandeModifiee.livreur = 'Livreur assigné automatiquement';
        }
        
        return commandeModifiee;
      }
      return commande;
    });

    this.updateCommandes(commandes);
  }

  /**
   * Assigne un livreur à une commande
   */
  assignerLivreur(id: number, nomLivreur: string): void {
    const commandes = this.commandesSubject.value.map(commande => 
      commande.id === id ? { ...commande, livreur: nomLivreur } : commande
    );

    this.updateCommandes(commandes);
  }

  /**
   * Supprime une commande
   */
  supprimerCommande(id: number): void {
    const commandes = this.commandesSubject.value.filter(c => c.id !== id);
    this.updateCommandes(commandes);
  }

  /**
   * Filtre les commandes par statut
   */
  getCommandesParStatut(statut: Commande['statut']): Commande[] {
    return this.commandesSubject.value.filter(c => c.statut === statut);
  }

  /**
   * Calcule les statistiques
   */
  getStatistiques(): Statistiques {
    const commandes = this.commandesSubject.value;
    
    return {
      enAttente: commandes.filter(c => c.statut === 'en_attente').length,
      enCours: commandes.filter(c => c.statut === 'en_cours').length,
      livrees: commandes.filter(c => c.statut === 'livree').length,
      revenuTotal: commandes
        .filter(c => c.statut === 'livree')
        .reduce((total, c) => total + c.prix, 0)
    };
  }

  /**
   * Met à jour les commandes et sauvegarde
   */
  private updateCommandes(commandes: Commande[]): void {
    this.commandesSubject.next(commandes);
    this.sauvegarderCommandes(commandes);
  }

  /**
   * Sauvegarde les commandes dans localStorage
   */
  private sauvegarderCommandes(commandes: Commande[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(commandes));
  }

  /**
   * Charge les commandes depuis localStorage
   */
  private chargerCommandes(): void {
    const data = localStorage.getItem(this.STORAGE_KEY);
    
    if (data) {
      try {
        const commandes = JSON.parse(data).map((c: any) => ({
          ...c,
          dateCreation: new Date(c.dateCreation)
        }));
        this.commandesSubject.next(commandes);
      } catch (error) {
        console.error('Erreur lors du chargement des commandes:', error);
        this.commandesSubject.next([]);
      }
    }
  }

  /**
   * Réinitialise toutes les commandes
   */
  reinitialiser(): void {
    this.updateCommandes([]);
  }
}