// src/app/models/commande.model.ts
export interface Commande {
  id: number;
  clientNom: string;
  clientTelephone: string;
  adresseDepart: string;
  adresseArrivee: string;
  description: string;
  statut: 'en_attente' | 'en_cours' | 'livree' | 'annulee';
  prix: number;
  dateCreation: Date;
  livreur?: string;
}

export interface Statistiques {
  enAttente: number;
  enCours: number;
  livrees: number;
  revenuTotal: number;
}