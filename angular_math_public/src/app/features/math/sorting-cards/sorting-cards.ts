import {
  Component,
  Input,
  Output,
  EventEmitter,
  Injectable,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';

export interface Point {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface Zone {
  xStart: number;
  xEnd: number;
  yStart: number;
  yEnd: number;
}

export type CategoryId = 1 | 2 | 3;

export interface CategoryConfig {
  id: CategoryId;
  label: string;
  zone: Zone;
}

export interface CardModel {
  id: number;
  label: string;
  shapeClass: string;
  position: Point;
  categoryId: CategoryId | null;
}

export interface Rect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface CardLayoutOptions {
  cardWidth: number;
  cardHeight: number;
}

@Injectable({ providedIn: 'root' })
export class SortingCardsLayoutService {
  getSmartSnapPositions(
    cardCount: number,
    boardSize: Size,
    innerRect: Rect,
    options: CardLayoutOptions,
  ): Point[] {
    if (cardCount <= 0) {
      return [];
    }

    const centeredY = this.clamp(
      innerRect.top + (innerRect.height - options.cardHeight) / 2,
      0,
      boardSize.height - options.cardHeight,
    );

    if (cardCount === 1) {
      return [
        {
          x: this.clamp(
            innerRect.left + (innerRect.width - options.cardWidth) / 2,
            0,
            boardSize.width - options.cardWidth,
          ),
          y: centeredY,
        },
      ];
    }

    if (cardCount === 2) {
      return [
        {
          x: this.clamp(innerRect.left, 0, boardSize.width - options.cardWidth),
          y: centeredY,
        },
        {
          x: this.clamp(
            innerRect.left + innerRect.width - options.cardWidth,
            0,
            boardSize.width - options.cardWidth,
          ),
          y: centeredY,
        },
      ];
    }

    const overlapStep = options.cardWidth * 0.5;
    const positions: Point[] = [];

    for (let index = 0; index < cardCount; index += 1) {
      positions.push({
        x: this.clamp(
          innerRect.left + index * overlapStep,
          0,
          boardSize.width - options.cardWidth,
        ),
        y: centeredY,
      });
    }

    return positions;
  }

  private clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
  }
}

@Component({
  selector: 'app-sorting-cards',
  imports: [],
  templateUrl: './sorting-cards.html',
  styleUrl: './sorting-cards.scss',
})
export class SortingCards {
  private static readonly CARD_WIDTH = 84;
  private static readonly CARD_HEIGHT = 77.6;
  private static readonly CATEGORY_INNER_TOP = 44;
  private static readonly CATEGORY_INNER_SIDE = 12;
  private static readonly CATEGORY_X_START = 0.62;
  private static readonly CATEGORY_WIDTH = 0.33;
  private static readonly CATEGORY_HEIGHT = 0.24;
  private static readonly CATEGORY_Y_STARTS: ReadonlyArray<number> = [0.08, 0.37, 0.66];

  private readonly layoutService = inject(SortingCardsLayoutService);

  readonly categories = signal<ReadonlyArray<CategoryConfig>>(
    SortingCards.buildCategories(),
  );
  readonly cards = signal<CardModel[]>(SortingCards.buildCards());
  readonly cardWidth = SortingCards.CARD_WIDTH;
  readonly cardHeight = SortingCards.CARD_HEIGHT;

  @Output() readonly cardDropped = new EventEmitter<{
    cardId: number;
    categoryId: CategoryId | null;
  }>();
  @Output() readonly cardsChanged = new EventEmitter<ReadonlyArray<CardModel>>();

  readonly categoryCounts = computed<Record<CategoryId, number>>(() => {
    const counts: Record<CategoryId, number> = { 1: 0, 2: 0, 3: 0 };

    for (const card of this.cards()) {
      if (card.categoryId !== null) {
        counts[card.categoryId] += 1;
      }
    }

    return counts;
  });

  private readonly cardsChangedEffect = effect(() => {
    this.cardsChanged.emit(this.cards());
  });

  @Input() set initialCards(value: CardModel[] | null) {
    if (!value || value.length === 0) {
      return;
    }

    this.cards.set(
      value.map((card) => ({
        ...card,
        position: { ...card.position },
      })),
    );
  }

  @Input() set categoryConfigs(value: CategoryConfig[] | null) {
    if (!value || value.length === 0) {
      return;
    }

    this.categories.set(value);
  }

  private dragOffset = signal<Point>({
    x: 0,
    y: 0,
  });

  private activeCardId = signal<number | null>(null);

  startCardDrag(event: PointerEvent, cardId: number): void {
    const card = event.currentTarget as HTMLElement;
    const bounds = card.getBoundingClientRect();

    card.setPointerCapture(event.pointerId);
    this.activeCardId.set(cardId);

    this.dragOffset.set({
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    });

    const draggedCard = this.getCardById(cardId);

    if (draggedCard) {
      const previousCategory = draggedCard.categoryId;
      this.setCardCategory(cardId, null);

      if (previousCategory !== null) {
        this.layoutCategoryCards(previousCategory, this.getBoardSize(event));
      }
    }
  }

  moveCard(event: PointerEvent, board: HTMLElement, cardId: number): void {
    const card = event.currentTarget as HTMLElement;

    if (!card.hasPointerCapture(event.pointerId)) {
      return;
    }

    if (this.activeCardId() !== cardId) {
      return;
    }

    if (!this.getCardById(cardId)) {
      return;
    }

    const boardBounds = board.getBoundingClientRect();
    const dragOffset = this.dragOffset();
    const nextX = event.clientX - boardBounds.left - dragOffset.x;
    const nextY = event.clientY - boardBounds.top - dragOffset.y;

    this.setCardPosition(cardId, {
      x: this.clamp(nextX, 0, boardBounds.width - SortingCards.CARD_WIDTH),
      y: this.clamp(nextY, 0, boardBounds.height - SortingCards.CARD_HEIGHT),
    });
  }

  stopCardDrag(event: PointerEvent, board: HTMLElement, cardId: number): void {
    const card = event.currentTarget as HTMLElement;

    if (card.hasPointerCapture(event.pointerId)) {
      card.releasePointerCapture(event.pointerId);
    }

    const boardBounds = board.getBoundingClientRect();
    this.resolveDropForCard(cardId, {
      width: boardBounds.width,
      height: boardBounds.height,
    });
    this.activeCardId.set(null);
  }

  private getBoardSize(event: PointerEvent): Size {
    const card = event.currentTarget as HTMLElement;
    const board = card.closest('.sorting-board') as HTMLElement | null;

    if (!board) {
      return { width: 0, height: 0 };
    }

    const bounds = board.getBoundingClientRect();

    return {
      width: bounds.width,
      height: bounds.height,
    };
  }

  resolveDropForCard(cardId: number, boardSize: Size): void {
    const card = this.getCardById(cardId);

    if (!card) {
      return;
    }

    if (boardSize.width <= 0 || boardSize.height <= 0) {
      card.categoryId = null;
      return;
    }

    const targetCategory = this.findContainingCategory(card, boardSize);

    if (targetCategory !== null) {
      this.setCardCategory(cardId, targetCategory);
      this.layoutCategoryCards(targetCategory, boardSize);
      this.cardDropped.emit({ cardId, categoryId: targetCategory });
      return;
    }

    this.setCardCategory(cardId, null);
    this.cardDropped.emit({ cardId, categoryId: null });
  }

  hasCardsInCategory(categoryId: CategoryId): boolean {
    return this.categoryCounts()[categoryId] > 0;
  }

  private findContainingCategory(card: CardModel, boardSize: Size): CategoryId | null {
    const centerXRatio =
      (card.position.x + SortingCards.CARD_WIDTH / 2) / boardSize.width;
    const centerYRatio =
      (card.position.y + SortingCards.CARD_HEIGHT / 2) / boardSize.height;

    for (const category of this.categories()) {
      const zone = category.zone;

      if (
        centerXRatio > zone.xStart &&
        centerXRatio < zone.xEnd &&
        centerYRatio > zone.yStart &&
        centerYRatio < zone.yEnd
      ) {
        return category.id;
      }
    }

    return null;
  }

  private layoutCategoryCards(categoryId: CategoryId, boardSize: Size): void {
    const cardsInCategory = this.cards
      ()
      .filter((card) => card.categoryId === categoryId)
      .sort((a, b) => a.id - b.id);

    const positions = this.getSmartSnapPositions(categoryId, cardsInCategory.length, boardSize);

    for (let index = 0; index < cardsInCategory.length; index += 1) {
      this.setCardPosition(cardsInCategory[index].id, positions[index]);
    }
  }

  private getSmartSnapPositions(
    categoryId: CategoryId,
    cardCount: number,
    boardSize: Size,
  ): Point[] {
    const category = this.categories().find((entry) => entry.id === categoryId);

    if (!category || cardCount <= 0) {
      return [];
    }

    const innerRect = this.getCategoryInnerRect(category.zone, boardSize);

    return this.layoutService.getSmartSnapPositions(
      cardCount,
      boardSize,
      innerRect,
      {
        cardWidth: SortingCards.CARD_WIDTH,
        cardHeight: SortingCards.CARD_HEIGHT,
      },
    );
  }

  private getCategoryInnerRect(zone: Zone, boardSize: Size): Rect {
    const zoneLeft = zone.xStart * boardSize.width;
    const zoneTop = zone.yStart * boardSize.height;
    const zoneWidth = (zone.xEnd - zone.xStart) * boardSize.width;
    const zoneHeight = (zone.yEnd - zone.yStart) * boardSize.height;

    return {
      left: zoneLeft + SortingCards.CATEGORY_INNER_SIDE,
      top: zoneTop + SortingCards.CATEGORY_INNER_TOP,
      width: zoneWidth - SortingCards.CATEGORY_INNER_SIDE * 2,
      height: zoneHeight - SortingCards.CATEGORY_INNER_TOP - 12,
    };
  }

  private setCardPosition(cardId: number, position: Point): void {
    this.cards.update((cards) =>
      cards.map((card) =>
        card.id === cardId
          ? {
              ...card,
              position,
            }
          : card,
      ),
    );
  }

  private setCardCategory(cardId: number, categoryId: CategoryId | null): void {
    this.cards.update((cards) =>
      cards.map((card) =>
        card.id === cardId
          ? {
              ...card,
              categoryId,
            }
          : card,
      ),
    );
  }

  private getCardById(cardId: number): CardModel | undefined {
    return this.cards().find((card) => card.id === cardId);
  }

  private clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
  }

  private static buildCategories(): ReadonlyArray<CategoryConfig> {
    const ids: CategoryId[] = [1, 2, 3];

    return ids.map((id, index) => {
      const xStart = SortingCards.CATEGORY_X_START;
      const yStart = SortingCards.CATEGORY_Y_STARTS[index];

      return {
        id,
        label: `Category ${id}`,
        zone: {
          xStart,
          xEnd: xStart + SortingCards.CATEGORY_WIDTH,
          yStart,
          yEnd: yStart + SortingCards.CATEGORY_HEIGHT,
        },
      };
    });
  }

  private static buildCards(): CardModel[] {
    return [
      {
        id: 1,
        label: 'Red equilateral triangle',
        shapeClass: 'shape-equilateral-triangle-red',
        position: { x: 40, y: 80 },
        categoryId: null,
      },
      {
        id: 2,
        label: 'Red square',
        shapeClass: 'shape-square-red',
        position: { x: 145, y: 80 },
        categoryId: null,
      },
      {
        id: 3,
        label: 'Blue circle',
        shapeClass: 'shape-circle-blue',
        position: { x: 250, y: 80 },
        categoryId: null,
      },
      {
        id: 4,
        label: 'Blue right triangle',
        shapeClass: 'shape-right-triangle-blue',
        position: { x: 92, y: 190 },
        categoryId: null,
      },
      {
        id: 5,
        label: 'Green rectangle',
        shapeClass: 'shape-rectangle-green',
        position: { x: 197, y: 190 },
        categoryId: null,
      },
    ];
  }
}
