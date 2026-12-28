import { TtcCalculator } from './ttc-calculator';

describe('TtcCalculator', () => {
  it('has the defaults described in the subject (quantite=1, prixHT=0, tva=18)', () => {
    const component = new TtcCalculator();
    expect(component.quantite).toBe(1);
    expect(component.prixHT).toBe(0);
    expect(component.tva).toBe(18);
  });

  it('computes prixUnitaireTTC and prixTotalTTC with no discount (qty=10, matches the subject screenshot)', () => {
    const component = new TtcCalculator();
    component.prixHT = 100;
    component.quantite = 10;
    component.tva = 18;

    expect(component.prixUnitaireTTC).toBeCloseTo(118);
    expect(component.remise).toBeCloseTo(0);
    expect(component.prixTotalTTC).toBeCloseTo(1180);
  });

  it('applies a 20% discount when quantite is strictly between 10 and 15 (inclusive of 15)', () => {
    const component = new TtcCalculator();
    component.prixHT = 100;
    component.quantite = 12;
    component.tva = 0;

    // prixTotalAvantRemise = 100 * 12 = 1200; remise = 20% = 240
    expect(component.remise).toBeCloseTo(240);
    expect(component.prixTotalTTC).toBeCloseTo(960);
  });

  it('applies a 30% discount when quantite is above 15', () => {
    const component = new TtcCalculator();
    component.prixHT = 100;
    component.quantite = 20;
    component.tva = 0;

    expect(component.remise).toBeCloseTo(600);
    expect(component.prixTotalTTC).toBeCloseTo(1400);
  });
});
