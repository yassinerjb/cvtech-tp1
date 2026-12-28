import { Component } from '@angular/core';

const DEFAULT_COLOR = '#ffffff';

@Component({
  selector: 'app-color-box',
  imports: [],
  templateUrl: './color-box.html',
  styleUrl: './color-box.css',
})
export class ColorBox {
  color = DEFAULT_COLOR;

  // Reads the input's current value directly from the template reference
  // (#colorInput, see color-box.html) instead of two-way binding — this is
  // exactly the pattern the subject's hint describes.
  updateColor(colorInput: HTMLInputElement): void {
    this.color = colorInput.value;
  }

  resetColor(): void {
    this.color = DEFAULT_COLOR;
  }
}
