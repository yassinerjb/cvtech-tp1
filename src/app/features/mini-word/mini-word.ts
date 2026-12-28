import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-mini-word',
  imports: [FormsModule, NgStyle],
  templateUrl: './mini-word.html',
  styleUrl: './mini-word.css',
})
export class MiniWord {
  color = '#22863a';
  fontSize = 16;
  readonly fonts = ['arial', 'georgia', 'courier new', 'comic sans ms', 'times new roman'];
  font = this.fonts[0];

  get paragraphStyle(): Record<string, string> {
    return {
      color: this.color,
      'font-size.px': String(this.fontSize),
      'font-family': this.font,
    };
  }
}
