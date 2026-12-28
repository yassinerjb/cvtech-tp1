import { TestBed } from '@angular/core/testing';
import { EmbaucheService } from './embauche';
import { ToastService, ToastMessage } from './toast';
import { Cv } from '../models/cv.model';

function makeCv(id: number): Cv {
  return { id, name: 'N', firstname: 'F', age: 20, cin: '0', job: 'job', path: '' };
}

function latestMessages(toastService: ToastService): ToastMessage[] {
  let messages: ToastMessage[] = [];
  toastService.messages$.subscribe((m) => (messages = m));
  return messages;
}

describe('EmbaucheService', () => {
  it('does not show an error toast for the first 3 hires', () => {
    const embaucheService = TestBed.inject(EmbaucheService);
    const toastService = TestBed.inject(ToastService);

    embaucheService.embaucher(makeCv(1));
    embaucheService.embaucher(makeCv(2));
    embaucheService.embaucher(makeCv(3));

    expect(latestMessages(toastService)).toEqual([]);
  });

  it('shows an error toast once more than 3 cvs are hired (budget exceeded)', () => {
    const embaucheService = TestBed.inject(EmbaucheService);
    const toastService = TestBed.inject(ToastService);

    embaucheService.embaucher(makeCv(1));
    embaucheService.embaucher(makeCv(2));
    embaucheService.embaucher(makeCv(3));
    embaucheService.embaucher(makeCv(4));

    const messages = latestMessages(toastService);
    expect(messages.length).toBe(1);
    expect(messages[0].type).toBe('error');
  });

  it('does not hire the same cv twice', () => {
    const embaucheService = TestBed.inject(EmbaucheService);
    const cv = makeCv(1);

    embaucheService.embaucher(cv);
    embaucheService.embaucher(cv);

    embaucheService.hired$.subscribe((hired) => {
      expect(hired.length).toBe(1);
    });
  });
});
