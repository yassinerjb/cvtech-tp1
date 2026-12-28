import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-ttc-calculator',
  imports: [FormsModule, DecimalPipe],
  templateUrl: './ttc-calculator.html',
  styleUrl: './ttc-calculator.css',
})
export class TtcCalculator {
  prixHT = 0;
  quantite = 1;
  tva = 18;

  get prixUnitaireTTC(): number {
    return this.prixHT * (1 + this.tva / 100);
  }

  get prixTotalAvantRemise(): number {
    return this.prixUnitaireTTC * this.quantite;
  }

  // 20% entre 10 (exclu) et 15 (inclus), 30% au-delà de 15, sinon aucune remise.
  get tauxRemise(): number {
    if (this.quantite > 15) {
      return 0.3;
    }
    if (this.quantite > 10) {
      return 0.2;
    }
    return 0;
  }

  get remise(): number {
    return this.prixTotalAvantRemise * this.tauxRemise;
  }

  get prixTotalTTC(): number {
    return this.prixTotalAvantRemise - this.remise;
  }
}
