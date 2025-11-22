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
      const commandePourAPI = {
        client_nom: this.formulaire.clientNom,
        client_telephone: this.formulaire.clientTelephone,
        adresse_depart: this.formulaire.adresseDepart,
        adresse_arrivee: this.formulaire.adresseArrivee,
        description: this.formulaire.description,
        prix: this.formulaire.prix
      };
      
      this.commandeService.ajouterCommande(commandePourAPI);
      this.resetFormulaire();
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
