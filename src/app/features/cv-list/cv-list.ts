import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { CvService } from '../../core/services/cv';
import { EmbaucheService } from '../../core/services/embauche';
import { Cv } from '../../core/models/cv.model';

@Component({
  selector: 'app-cv-list',
  imports: [AsyncPipe],
  templateUrl: './cv-list.html',
  styleUrl: './cv-list.css',
})
export class CvList {
  private readonly cvService = inject(CvService);
  private readonly embaucheService = inject(EmbaucheService);

  readonly cvs$ = this.cvService.cvs$;
  readonly selectedCv$ = this.cvService.selectedCv$;

  select(cv: Cv): void {
    this.cvService.selectCv(cv);
  }

  embaucher(cv: Cv, event: Event): void {
    event.stopPropagation(); // ne pas déclencher select() en même temps
    this.embaucheService.embaucher(cv);
  }
}
