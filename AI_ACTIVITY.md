# AI-Assisted Activity

The first version of this project was generated with an AI assistant (Claude).

## 1. Component generation
Components, hooks and pages were generated from the assignment requirements.

Sample prompt: "Create a React MovieCard component showing poster, title, year and rating."

## 2. Refactoring for reusability
| Reusable piece | Used by |
|---|---|
| `Rating` | MovieCard, MovieDetails |
| `Poster` (with "No image" fallback) | MovieCard, MovieDetails |
| `Loader`, `ErrorMessage` | Home, MovieDetails |
| `useFetch` | GenreFilter, MovieDetails |

Sample prompt: "The loading and error logic repeats in two components. Move it into a custom hook."

## 3. State management issues and solutions
| Problem | Solution in the code |
|---|---|
| A slow old search response could replace newer results | `AbortController` cancels the old request |
| An API call on every key press | `useDebounce` |
| Filters lost after opening a movie and going back | State stored in URL search params |
| Page number carrying over to a new search | `useMovies` resets to page 1 |

Sample prompt: "My search sometimes shows results for the previous word. Why?"

## My own observations
_Add the prompts you tried, what the AI got right or wrong, and what you changed._
