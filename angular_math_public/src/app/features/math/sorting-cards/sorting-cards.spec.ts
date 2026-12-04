import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SortingCards } from './sorting-cards';

describe('SortingCards', () => {
  let component: SortingCards;
  let fixture: ComponentFixture<SortingCards>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SortingCards],
    }).compileComponents();

    fixture = TestBed.createComponent(SortingCards);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('initializes with 5 cards and requested shape labels', () => {
    expect(component.cards().length).toBe(5);
    expect(component.cards().map((card) => card.label)).toEqual([
      'Red equilateral triangle',
      'Red square',
      'Blue circle',
      'Blue right triangle',
      'Green rectangle',
    ]);
  });

  it('snaps a card into category one when card center is inside category one zone', () => {
    component.cards()[0].position = { x: 760, y: 50 };

    component.resolveDropForCard(1, { width: 1000, height: 560 });

    const card = component.cards()[0];

    expect(card.categoryId).toBe(1);
    expect(component.hasCardsInCategory(1)).toBe(true);
    expect(card.position.x).toBeCloseTo(743, 6);
  });

  it('snaps a card into category two when card center is inside category two zone', () => {
    component.cards()[1].position = { x: 760, y: 210 };

    component.resolveDropForCard(2, { width: 1000, height: 560 });

    const card = component.cards()[1];

    expect(card.categoryId).toBe(2);
    expect(component.hasCardsInCategory(2)).toBe(true);
  });

  it('snaps a card into category three when card center is inside category three zone', () => {
    component.cards()[2].position = { x: 760, y: 375 };

    component.resolveDropForCard(3, { width: 1000, height: 560 });

    const card = component.cards()[2];

    expect(card.categoryId).toBe(3);
    expect(component.hasCardsInCategory(3)).toBe(true);
  });

  it('stays unassigned when card center is outside all zones', () => {
    component.cards()[3].position = { x: 120, y: 120 };

    component.resolveDropForCard(4, { width: 1000, height: 560 });

    const card = component.cards()[3];

    expect(card.categoryId).toBeNull();
    expect(card.position).toEqual({ x: 120, y: 120 });
  });

  it('centers a single card inside category drop zone', () => {
    component.cards()[0].position = { x: 760, y: 50 };

    component.resolveDropForCard(1, { width: 1000, height: 560 });

    const card = component.cards()[0];

    expect(card.position.x).toBeCloseTo(743, 6);
    expect(card.position.y).toBeCloseTo(89.2, 6);
  });

  it('places two cards left and right with no overlap', () => {
    component.cards()[0].position = { x: 760, y: 50 };
    component.cards()[1].position = { x: 760, y: 50 };

    component.resolveDropForCard(1, { width: 1000, height: 560 });
    component.resolveDropForCard(2, { width: 1000, height: 560 });

    const first = component.cards()[0];
    const second = component.cards()[1];

    expect(first.position.x).toBeCloseTo(632, 6);
    expect(second.position.x).toBeCloseTo(854, 6);
    expect(second.position.x - first.position.x).toBeGreaterThanOrEqual(84);
  });

  it('overlaps cards by 50 percent for three or more cards and starts left aligned', () => {
    component.cards()[0].position = { x: 760, y: 50 };
    component.cards()[1].position = { x: 760, y: 50 };
    component.cards()[2].position = { x: 760, y: 50 };

    component.resolveDropForCard(1, { width: 1000, height: 560 });
    component.resolveDropForCard(2, { width: 1000, height: 560 });
    component.resolveDropForCard(3, { width: 1000, height: 560 });

    const first = component.cards()[0];
    const second = component.cards()[1];
    const third = component.cards()[2];

    expect(first.position.x).toBeCloseTo(632, 6);
    expect(second.position.x).toBeCloseTo(674, 6);
    expect(third.position.x).toBeCloseTo(716, 6);
    expect(second.position.x - first.position.x).toBeCloseTo(42, 6);
    expect(third.position.x - second.position.x).toBeCloseTo(42, 6);
  });

  it('treats border contact as outside to avoid line ambiguity', () => {
    component.cards()[4].position = { x: 565, y: 50 };

    component.resolveDropForCard(5, { width: 1000, height: 560 });

    const card = component.cards()[4];

    expect(card.categoryId).toBeNull();
  });
});
