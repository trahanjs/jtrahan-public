import {
  Component,
  EventEmitter,
  Injectable,
  Input,
  Output,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';

type ShadeDirection = 'left' | 'right';

export interface InequalityNumberLineModel {
  selectedIndex: number | null;
  selectedValue: number | null;
  isClosed: boolean;
  shadeDirection: ShadeDirection | null;
  inequalityText: string;
}

@Injectable({ providedIn: 'root' })
export class InequalityNumberLineFormatterService {
  format(model: InequalityNumberLineModel): string {
    if (model.selectedValue === null) {
      return 'No inequality selected';
    }

    const displayValue = this.formatValue(model.selectedValue);

    if (model.shadeDirection === null) {
      return model.isClosed ? `x = ${displayValue}` : `x \u2260 ${displayValue}`;
    }

    if (model.shadeDirection === 'left') {
      return model.isClosed ? `x \u2264 ${displayValue}` : `x < ${displayValue}`;
    }

    return model.isClosed ? `x \u2265 ${displayValue}` : `x > ${displayValue}`;
  }

  private formatValue(value: number): string {
    if (Number.isInteger(value)) {
      return value.toString();
    }

    return parseFloat(value.toFixed(2)).toString();
  }
}

@Component({
  imports: [],
  selector: 'app-inequality-number-line',
  styleUrl: './inequality-number-line.scss',
  templateUrl: './inequality-number-line.html',
})
export class InequalityNumberLine {
  private static readonly LINE_START_RATIO = 0.08;
  private static readonly LINE_SPAN_RATIO = 0.84;

  private readonly formatter = inject(InequalityNumberLineFormatterService);

  readonly tickValues = signal<ReadonlyArray<number>>([-2, -1, 0, 1, 2]);
  readonly centerTickValue = computed<number>(() => {
    const ticks = this.tickValues();
    const middleIndex = Math.floor(ticks.length / 2);

    return ticks[middleIndex] ?? 0;
  });
  readonly selectedRatio = signal<number | null>(null);
  readonly selectedIndex = computed<number | null>(() => {
    const ratio = this.selectedRatio();

    if (ratio === null) {
      return null;
    }

    return Math.round(ratio * (this.tickValues().length - 1));
  });
  readonly isClosed = signal(true);
  readonly shadeDirection = signal<ShadeDirection | null>(null);
  readonly canShade = computed(() => this.selectedRatio() !== null);
  readonly selectedValue = computed<number | null>(() => {
    const ratio = this.selectedRatio();
    const ticks = this.tickValues();

    if (ratio === null || ticks.length === 0) {
      return null;
    }

    const minimum = ticks[0] ?? 0;
    const maximum = ticks[ticks.length - 1] ?? minimum;
    const span = maximum - minimum;

    return minimum + ratio * span;
  });
  readonly currentState = computed<InequalityNumberLineModel>(() => {
    const state: InequalityNumberLineModel = {
      selectedIndex: this.selectedIndex(),
      selectedValue: this.selectedValue(),
      isClosed: this.isClosed(),
      shadeDirection: this.shadeDirection(),
      inequalityText: '',
    };

    return {
      ...state,
      inequalityText: this.formatter.format(state),
    };
  });

  @Output() readonly stateChange = new EventEmitter<InequalityNumberLineModel>();
  @Output() readonly inequalityChange = new EventEmitter<string>();

  @Input() set tickValuesInput(value: ReadonlyArray<number> | null) {
    if (!value || value.length < 2) {
      return;
    }

    this.tickValues.set([...value]);
    this.selectedRatio.update((ratio) => {
      if (ratio === null) {
        return null;
      }

      return this.clamp(ratio, 0, 1);
    });
  }

  @Input() set initialState(value: Partial<InequalityNumberLineModel> | null) {
    if (!value) {
      return;
    }

    if (value.selectedIndex !== undefined) {
      const nextRatio =
        value.selectedIndex === null
          ? null
          : this.clamp(value.selectedIndex, 0, this.tickValues().length - 1) /
            Math.max(this.tickValues().length - 1, 1);
      this.selectedRatio.set(nextRatio);
    }

    if (value.isClosed !== undefined) {
      this.isClosed.set(value.isClosed);
    }

    if (value.shadeDirection !== undefined) {
      this.shadeDirection.set(value.shadeDirection);
    }
  }

  private readonly emitStateEffect = effect(() => {
    const state = this.currentState();

    this.stateChange.emit(state);
    this.inequalityChange.emit(state.inequalityText);
  });

  private dragMoved = false;
  private suppressNextClick = false;

  selectTick(index: number): void {
    const clampedIndex = this.clamp(index, 0, this.tickValues().length - 1);
    this.selectedRatio.set(clampedIndex / Math.max(this.tickValues().length - 1, 1));
    this.isClosed.set(true);
  }

  setPointFromClientX(clientX: number, numberLine: HTMLElement): void {
    this.selectedRatio.set(this.ratioFromClientX(clientX, numberLine));
    this.isClosed.set(true);
  }

  setPointFromPointer(event: PointerEvent, numberLine: HTMLElement): void {
    this.setPointFromClientX(event.clientX, numberLine);
  }

  startCircleDrag(event: PointerEvent): void {
    this.dragMoved = false;
    this.suppressNextClick = false;
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  }

  moveCircle(event: PointerEvent, numberLine: HTMLElement): void {
    if (!(event.currentTarget as HTMLElement).hasPointerCapture(event.pointerId)) {
      return;
    }

    this.dragMoved = true;
    this.selectedRatio.set(this.ratioFromClientX(event.clientX, numberLine));
  }

  stopCircleDrag(event: PointerEvent): void {
    const circle = event.currentTarget as HTMLElement;

    if (circle.hasPointerCapture(event.pointerId)) {
      circle.releasePointerCapture(event.pointerId);
    }

    if (this.dragMoved) {
      this.suppressNextClick = true;
    }
  }

  toggleCircle(): void {
    if (this.suppressNextClick) {
      this.suppressNextClick = false;
      return;
    }

    this.isClosed.update((value) => !value);
  }

  setShade(direction: ShadeDirection): void {
    if (!this.canShade()) {
      return;
    }

    this.shadeDirection.update((current) => (current === direction ? null : direction));
  }

  moveSelection(step: number): void {
    const currentIndex = this.selectedIndex();
    const nextIndex = (() => {
      if (currentIndex === null) {
        return step > 0 ? 0 : this.tickValues().length - 1;
      }

      return this.clamp(currentIndex + step, 0, this.tickValues().length - 1);
    })();

    this.selectedRatio.set(nextIndex / Math.max(this.tickValues().length - 1, 1));
  }

  setCenterValue(rawValue: string): void {
    const parsedValue = Number(rawValue.trim());

    if (!Number.isInteger(parsedValue)) {
      return;
    }

    const centeredTicks = [
      parsedValue - 2,
      parsedValue - 1,
      parsedValue,
      parsedValue + 1,
      parsedValue + 2,
    ] as const;

    this.tickValues.set(centeredTicks);
    this.selectedRatio.update((ratio) => {
      if (ratio === null) {
        return null;
      }

      return this.clamp(ratio, 0, 1);
    });
  }

  clearSelection(): void {
    this.selectedRatio.set(null);
    this.shadeDirection.set(null);
  }

  reset(): void {
    this.clearSelection();
    this.isClosed.set(true);
  }

  onKeyboardControl(event: KeyboardEvent): void {
    switch (event.key) {
      case 'ArrowLeft':
        this.moveSelection(-1);
        event.preventDefault();
        break;
      case 'ArrowRight':
        this.moveSelection(1);
        event.preventDefault();
        break;
      case 'Enter':
      case ' ': {
        if (this.selectedRatio() === null) {
          return;
        }

        this.toggleCircle();
        event.preventDefault();
        break;
      }
      default:
        break;
    }
  }

  private ratioFromClientX(clientX: number, numberLine: HTMLElement): number {
    const bounds = numberLine.getBoundingClientRect();
    const rawRatio = (clientX - bounds.left) / bounds.width;
    return this.clamp(
      (rawRatio - InequalityNumberLine.LINE_START_RATIO) /
        InequalityNumberLine.LINE_SPAN_RATIO,
      0,
      1,
    );
  }

  private clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
  }
}
