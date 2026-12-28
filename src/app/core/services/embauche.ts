import { Injectable, inject } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Cv } from '../models/cv.model';
import { ToastService } from './toast';

const BUDGET_MAX = 3;

@Injectable({
  providedIn: 'root',
})
export class EmbaucheService {
  private readonly toastService = inject(ToastService);

  private readonly hiredSubject = new BehaviorSubject<Cv[]>([]);
  readonly hired$ = this.hiredSubject.asObservable();

  embaucher(cv: Cv): void {
    const current = this.hiredSubject.value;

    if (current.some((hired) => hired.id === cv.id)) {
      return; // déjà embauché, on ne l'ajoute pas deux fois
    }

    const updated = [...current, cv];
    this.hiredSubject.next(updated);

    if (updated.length > BUDGET_MAX) {
      this.toastService.error(
        `Budget dépassé : ${updated.length} Cvs embauchés (maximum recommandé : ${BUDGET_MAX}).`,
      );
    }
  }
}
