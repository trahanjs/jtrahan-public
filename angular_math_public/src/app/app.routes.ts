import { Routes } from '@angular/router';
import { InequalityNumberLine } from './features/math/inequality-number-line/inequality-number-line';
import { SortingCards } from './features/math/sorting-cards/sorting-cards';

export const routes: Routes = [
  {
    path: 'lessons/inequality-number-line',
    component: InequalityNumberLine,
  },
  {
    path: 'lessons/sorting-cards',
    component: SortingCards,
  },
];