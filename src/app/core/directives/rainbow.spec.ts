import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { RainbowDirective } from './rainbow';

@Component({
  imports: [RainbowDirective],
  template: `
    <input appRainbow />
    <div appRainbow>not an input</div>
  `,
})
class HostComponent {}

describe('RainbowDirective', () => {
  it('changes color and border-color on keyup when applied to an <input>', async () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    await fixture.whenStable();

    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    expect(input.style.color).toBe('');

    input.dispatchEvent(new KeyboardEvent('keyup'));
    fixture.detectChanges();

    expect(input.style.color).not.toBe('');
    expect(input.style.color).toBe(input.style.borderColor);
  });

  it('stays inert (no style change) when applied to a non-<input> tag', async () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    await fixture.whenStable();

    const div: HTMLDivElement = fixture.nativeElement.querySelector('div');

    div.dispatchEvent(new KeyboardEvent('keyup'));
    fixture.detectChanges();

    expect(div.style.color).toBe('');
    expect(div.style.borderColor).toBe('');
  });
});
