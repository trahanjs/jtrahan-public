# Angular Interview Lab

Small Angular exercises used for interview prep, focused on clean component architecture, interaction design, and testability.

This public version intentionally includes only the polished math features.

## Lessons Included

Implemented routes:

- `/lessons/inequality-number-line`
- `/lessons/sorting-cards`

Feature paths:

- `src/app/features/math/inequality-number-line/`
- `src/app/features/math/sorting-cards/`

### Behavior

- Static tick values are declared in code (`[-2, -1, 0, 1, 2]`).
- Clicking a tick places a closed endpoint circle.
- Clicking the circle toggles closed/open endpoint state.
- Dragging the circle moves it across valid ticks only.
- Left and right ghost arrows are mutually exclusive shading controls.

## Getting Started

Install dependencies:

```bash
npm install
```

Start dev server:

```bash
npm start
```

Then open:

- `http://localhost:4200/lessons/inequality-number-line`
- `http://localhost:4200/lessons/sorting-cards`

## Scripts

Build:

```bash
npm run build
```

Run tests:

```bash
npm test -- --watch=false
```

## Project Structure

```text
src/app/
	app.config.ts
	app.routes.ts
	features/
		math/
			inequality-number-line/
			sorting-cards/
```

## Interview Talking Points

- Standalone component design with isolated feature routing.
- Pointer-event drag interactions with boundary clamping.
- Template control flow using `@for` and `@if`.
- Focused unit tests for component behavior.

## Notes

- This workspace intentionally keeps educational features isolated by route instead of mixing unrelated domains in one page.
- Additional lessons can follow the same pattern under `src/app/features/`.
