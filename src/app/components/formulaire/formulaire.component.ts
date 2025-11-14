// src/app/components/formulaire/formulaire.component.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CommandeService } from '../../services/commande.service';

@Component({
  selector: 'app-formulaire',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formulaire.component.html',
  styleUrls: ['./formulaire.component.css']
})
export class FormulaireComponent {
  formulaire = {
    clientNom: '',
    clientTelephone: '',
    adresseDepart: '',
    adresseArrivee: '',
    description: '',
    prix: 0
  };

  constructor(private commandeService: CommandeService) {}

  onSubmit(): void {
    if (this.isFormulaireValide()) {
      this.commandeService.ajouterCommande(this.formulaire);
      this.resetFormulaire();
      alert('✅ Commande créée avec succès !');
    }
  }

  isFormulaireValide(): boolean {
    return !!(
      this.formulaire.clientNom.trim() &&
      this.formulaire.clientTelephone.trim() &&
      this.formulaire.adresseDepart.trim() &&
      this.formulaire.adresseArrivee.trim() &&
      this.formulaire.description.trim() &&
      this.formulaire.prix > 0
    );
  }

  resetFormulaire(): void {
    this.formulaire = {
      clientNom: '',
      clientTelephone: '',
      adresseDepart: '',
      adresseArrivee: '',
      description: '',
      prix: 0
    };
  }
}