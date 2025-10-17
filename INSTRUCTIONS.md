# Frontend Technical Test — Movie Explorer

Build a small React application that allows users to search and display movies from a public API (e.g., OMDb API).

## Functional requirements

- Search movies by title via a text input.
- Show results as cards (poster, title, year). Handle loading, empty, and error states.
- Click a movie to view a details page (title, synopsis, actors, IMDb rating, etc.) with navigation back to the list.
- Allow adding/removing favorites and persist them in `localStorage`.

## Technical requirements

- React + TypeScript
- State: React Context (or alternative like Zustand/Recoil)
- Styling: TailwindCSS or CSS Modules
- Data fetching: `fetch` or Axios
- Strict typing for models (e.g., `interface Movie`)
- Clear project structure (components, hooks, context, utils)

## Optional bonus features

- Pagination or infinite scroll
- Filters (year, rating)
- Debounced search input
- Unit tests for key components
- Centralized error handling via `ErrorBoundary`
- Dark mode

## Evaluation criteria (high level)

- Code structure & readability
- Correct use of React and hooks
- State management and data flow
- UI/UX and responsiveness
- TypeScript quality
- Tests or bonus features

## Notes

- This project uses pnpm and is compatible with modern React & tooling. See `README.md` for setup commands.
