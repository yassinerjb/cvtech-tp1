import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { CvService } from '../../core/services/cv';

@Component({
  selector: 'app-cv-detail',
  imports: [AsyncPipe],
  templateUrl: './cv-detail.html',
  styleUrl: './cv-detail.css',
})
export class CvDetail {
  private readonly cvService = inject(CvService);

  readonly selectedCv$ = this.cvService.selectedCv$;
}
