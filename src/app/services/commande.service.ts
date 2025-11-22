// src/app/services/commande.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { Commande, Statistiques } from '../models/commande.model';

@Injectable({
  providedIn: 'root'
})
export class CommandeService {
  private readonly API_URL = 'http://localhost:8000/api';
  private commandesSubject = new BehaviorSubject<Commande[]>([]);
  public commandes$: Observable<Commande[]> = this.commandesSubject.asObservable();

  constructor(private http: HttpClient) {
    this.chargerCommandes();
  }

  chargerCommandes(): void {
    this.http.get<{ success: boolean; data: any[] }>(`${this.API_URL}/commandes`)
      .subscribe({
        next: (response) => {
          const commandes = response.data.map((c: any) => ({
            ...c,
            dateCreation: new Date(c.created_at)
          }));
          console.log('📦 Commandes chargées depuis API:', commandes);
          this.commandesSubject.next(commandes);
        },
        error: (error) => {
          console.error('❌ Erreur chargement:', error);
        }
      });
  }

  getCommandes(): Commande[] {
    return this.commandesSubject.value;
  }

  ajouterCommande(commande: any): void {
    this.http.post<{ success: boolean; data: any }>(`${this.API_URL}/commandes`, commande)
      .subscribe({
        next: (response) => {
          console.log('✅ Commande créée:', response.data);
          this.chargerCommandes();
        },
        error: (error) => {
          console.error('❌ Erreur création:', error);
          alert('Erreur lors de la création de la commande');
        }
      });
  }

  changerStatut(id: number, nouveauStatut: string): void {
    this.http.patch(`${this.API_URL}/commandes/${id}/statut`, { statut: nouveauStatut })
      .subscribe({
        next: () => {
          console.log('✅ Statut changé');
          this.chargerCommandes();
        },
        error: (error) => console.error('❌ Erreur statut:', error)
      });
  }

  supprimerCommande(id: number): void {
    this.http.delete(`${this.API_URL}/commandes/${id}`)
      .subscribe({
        next: () => {
          console.log('✅ Commande supprimée');
          this.chargerCommandes();
        },
        error: (error) => console.error('❌ Erreur suppression:', error)
      });
  }

  getCommandesParStatut(statut: string): Commande[] {
    return this.commandesSubject.value.filter((c: any) => c.statut === statut);
  }

  getStatistiques(): Statistiques {
    const commandes = this.commandesSubject.value;
    return {
      enAttente: commandes.filter((c: any) => c.statut === 'en_attente').length,
      enCours: commandes.filter((c: any) => c.statut === 'en_cours').length,
      livrees: commandes.filter((c: any) => c.statut === 'livree').length,
      revenuTotal: commandes
        .filter((c: any) => c.statut === 'livree')
        .reduce((total: number, c: any) => total + Number(c.prix), 0)
    };
  }
}
