import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Cv } from '../models/cv.model';

const SEED_CVS: Cv[] = [
  {
    id: 1,
    name: 'Sellaouti',
    firstname: 'Aymen',
    age: 29,
    cin: '12345678',
    job: 'Développeur Full-Stack',
    path: '',
  },
  {
    id: 2,
    name: 'Sellaouti',
    firstname: 'Skander',
    age: 26,
    cin: '23456789',
    job: 'Ingénieur Réseaux',
    path: '',
  },
  {
    id: 3,
    name: 'Worker',
    firstname: 'Travail',
    age: 24,
    cin: '34567890',
    job: 'Cherche travail worker',
    path: '',
  },
  {
    id: 4,
    name: 'Chaabane',
    firstname: 'Mahdi',
    age: 27,
    cin: '45678901',
    job: 'Designer UX/UI',
    path: '',
  },
  {
    id: 5,
    name: 'Fkih',
    firstname: 'Mehdi',
    age: 31,
    cin: '56789012',
    job: 'Chef de projet',
    path: '',
  },
];

/**
 * Holds the Cv data and, just as important for this exercise, the
 * currently SELECTED Cv (shared state between CvList and CvDetail, which
 * are siblings — neither is a parent of the other, so a shared service is
 * the natural way for them to communicate, rather than @Input/@Output).
 */
@Injectable({
  providedIn: 'root',
})
export class CvService {
  private readonly cvsSubject = new BehaviorSubject<Cv[]>(SEED_CVS);
  readonly cvs$ = this.cvsSubject.asObservable();

  private readonly selectedCvSubject = new BehaviorSubject<Cv | null>(null);
  readonly selectedCv$ = this.selectedCvSubject.asObservable();

  selectCv(cv: Cv): void {
    this.selectedCvSubject.next(cv);
  }
}
