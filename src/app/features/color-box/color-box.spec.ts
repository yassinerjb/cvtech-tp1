import { ColorBox } from './color-box';

describe('ColorBox', () => {
  it('starts with the default (white) color', () => {
    const component = new ColorBox();
    expect(component.color).toBe('#ffffff');
  });

  it('updates the color from the input value', () => {
    const component = new ColorBox();
    const fakeInput = { value: 'rgb(10, 20, 30)' } as HTMLInputElement;

    component.updateColor(fakeInput);

    expect(component.color).toBe('rgb(10, 20, 30)');
  });

  it('resets the color back to the default', () => {
    const component = new ColorBox();
    component.updateColor({ value: 'red' } as HTMLInputElement);

    component.resetColor();

    expect(component.color).toBe('#ffffff');
  });
});
