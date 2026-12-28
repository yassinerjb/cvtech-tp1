import { Directive, ElementRef, HostBinding, HostListener, OnInit, inject } from '@angular/core';

/**
 * Applied to an <input>: on every keystroke (keyup), picks a new random
 * color for both the text color and the border color.
 *
 * The subject asks that the directive "does not activate itself" when
 * applied to a tag where it makes no sense. Angular does not offer a way
 * to literally cancel a directive's instantiation from inside itself, so
 * the equivalent behaviour implemented here is: check the host tag in
 * `ngOnInit`, and if it isn't an <input>, the keyup handler becomes a
 * no-op — the directive exists but never changes anything.
 */
@Directive({
  selector: '[appRainbow]',
})
export class RainbowDirective implements OnInit {
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  @HostBinding('style.color') color = '';
  @HostBinding('style.border-color') borderColor = '';

  private appliesToThisTag = false;

  ngOnInit(): void {
    this.appliesToThisTag = this.elementRef.nativeElement.tagName === 'INPUT';
  }

  @HostListener('keyup')
  onKeyup(): void {
    if (!this.appliesToThisTag) {
      return;
    }

    const randomColor = this.generateRandomColor();
    this.color = randomColor;
    this.borderColor = randomColor;
  }

  private generateRandomColor(): string {
    const channel = () => Math.floor(Math.random() * 256);
    return `rgb(${channel()}, ${channel()}, ${channel()})`;
  }
}
