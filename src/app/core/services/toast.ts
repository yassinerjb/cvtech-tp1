import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type ToastType = 'info' | 'success' | 'error';

export interface ToastMessage {
  id: number;
  text: string;
  type: ToastType;
}

/**
 * Tiny home-made toast/notification service: no external library needed
 * for something this simple. Any component can call `toastService.error(...)`
 * and the <app-toast> placed once in the root component (see app.html)
 * will display it automatically, since both share the same `messages$`.
 */
@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private readonly messagesSubject = new BehaviorSubject<ToastMessage[]>([]);
  readonly messages$ = this.messagesSubject.asObservable();

  private nextId = 1;

  show(text: string, type: ToastType = 'info', durationMs = 4000): void {
    const id = this.nextId++;
    this.messagesSubject.next([...this.messagesSubject.value, { id, text, type }]);

    setTimeout(() => this.dismiss(id), durationMs);
  }

  error(text: string): void {
    this.show(text, 'error');
  }

  success(text: string): void {
    this.show(text, 'success');
  }

  dismiss(id: number): void {
    this.messagesSubject.next(
      this.messagesSubject.value.filter((message) => message.id !== id),
    );
  }
}
