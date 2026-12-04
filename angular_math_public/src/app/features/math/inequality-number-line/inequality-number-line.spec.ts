import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InequalityNumberLine } from './inequality-number-line';

describe('InequalityNumberLine', () => {
  let component: InequalityNumberLine;
  let fixture: ComponentFixture<InequalityNumberLine>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InequalityNumberLine],
    }).compileComponents();

    fixture = TestBed.createComponent(InequalityNumberLine);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('selectTick sets selected index and resets to closed circle', () => {
    component.toggleCircle();

    component.selectTick(2);

    expect(component.selectedIndex()).toBe(2);
    expect(component.isClosed()).toBe(true);
  });

  it('toggleCircle toggles open/closed when no drag suppression is active', () => {
    component.toggleCircle();

    expect(component.isClosed()).toBe(false);
  });

  it('setShade is mutually exclusive and toggles off when clicked twice', () => {
    component.setShade('left');
    expect(component.shadeDirection()).toBeNull();

    component.selectTick(2);
    component.setShade('left');
    expect(component.shadeDirection()).toBe('left');

    component.setShade('right');
    expect(component.shadeDirection()).toBe('right');

    component.setShade('right');
    expect(component.shadeDirection()).toBeNull();
  });

  it('formats inequality text from the current signal state', () => {
    component.selectTick(3);
    component.setShade('left');
    component.toggleCircle();

    expect(component.currentState().inequalityText).toBe('x < 1');
  });

  it('accepts custom tick values via input setter', () => {
    component.tickValuesInput = [-4, -2, 0, 2, 4];
    component.selectTick(4);

    expect(component.selectedValue()).toBe(4);
  });

  it('setCenterValue recenters ticks to two values on each side', () => {
    component.setCenterValue('7');

    expect(component.tickValues()).toEqual([5, 6, 7, 8, 9]);
    expect(component.centerTickValue()).toBe(7);
  });

  it('setCenterValue ignores non-integer input', () => {
    const before = component.tickValues();

    component.setCenterValue('3.5');

    expect(component.tickValues()).toEqual(before);
  });

  it('setPointFromClientX allows decimal positions between tick labels', () => {
    component.setCenterValue('7');

    const numberLine = {
      getBoundingClientRect: () => ({ left: 0, width: 100 }),
    } as HTMLElement;

    component.setPointFromClientX(60.5, numberLine);

    expect(component.selectedValue()).toBeCloseTo(7.5, 4);
  });

  it('formats inequality text with decimal values from continuous placement', () => {
    component.setCenterValue('7');
    const numberLine = {
      getBoundingClientRect: () => ({ left: 0, width: 100 }),
    } as HTMLElement;

    component.setPointFromClientX(60.5, numberLine);
    component.setShade('right');
    component.toggleCircle();

    expect(component.currentState().inequalityText).toBe('x > 7.5');
  });

  it('emits inequality changes through effect', () => {
    const emitted: string[] = [];
    component.inequalityChange.subscribe((value) => emitted.push(value));

    component.selectTick(4);
    component.setShade('right');
    fixture.detectChanges();

    expect(emitted.at(-1)).toBe('x \u2265 2');
  });
});
