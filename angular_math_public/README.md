# Angular Math Public

Focused Angular exercises that demonstrate interactive math UI behavior, component architecture, and testable state-driven design.

This public project intentionally includes only polished math features.

## Included Lessons

- Inequality Number Line
	- Route: /lessons/inequality-number-line
	- Folder: src/app/features/math/inequality-number-line/
- Sorting Cards
	- Route: /lessons/sorting-cards
	- Folder: src/app/features/math/sorting-cards/

## What This Demonstrates

- Standalone Angular component patterns with route-based feature isolation
- Signal-based state modeling for interaction-heavy UIs
- Pointer and drag interaction logic with clamping and boundary rules
- Behavior-focused unit tests for core interactions

## Local Development

Prerequisites:

- Node.js 18+
- npm

Install and run:

```bash
npm install
npm start
```

Then open:

- http://localhost:4200/lessons/inequality-number-line
- http://localhost:4200/lessons/sorting-cards

## Scripts

- Start dev server: npm start
- Build production bundle: npm run build
- Run tests: npm test -- --watch=false

## High-Level Structure

```text
src/app/
	app.config.ts
	app.routes.ts
	features/
		math/
			inequality-number-line/
			sorting-cards/
```

## Notes

- Non-math interview practice components are excluded from this public folder by design.
- New math lessons can follow the same route-isolated feature structure.
