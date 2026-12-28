import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { EmbaucheService } from '../../core/services/embauche';

@Component({
  selector: 'app-hired-list',
  imports: [AsyncPipe],
  templateUrl: './hired-list.html',
  styleUrl: './hired-list.css',
})
export class HiredList {
  private readonly embaucheService = inject(EmbaucheService);

  readonly hired$ = this.embaucheService.hired$;
}
