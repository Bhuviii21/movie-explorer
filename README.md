# 🎬 Movie Explorer

A React application to search and browse movies using the [TMDB API](https://developer.themoviedb.org/).

## Features
- Search movies (waits until you stop typing)
- Movie details: overview, runtime, genres, director, cast
- Ratings and vote counts
- Category (genre) filters
- Load more pagination
- Responsive layout for mobile and desktop
- Error messages with retry, and loading spinners
- Search and filter are kept in the URL

## Tech stack
React, React Router, Vite, plain CSS

## Run locally
1. Install [Node.js](https://nodejs.org/) (20.19+ or 22.12+).
2. Create a free account at themoviedb.org, then go to Settings → API and copy the **API Key**.
3. Copy `.env.example` to `.env` and paste your key.
4. Run:
   ```bash
   npm install
   npm run dev
   ```
5. Open http://localhost:5173

## Push to GitHub
Create an empty repository on GitHub, then:
```bash
git init
git add .
git commit -m "Movie Explorer app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/movie-explorer.git
git push -u origin main
```

## Deploy (Vercel)
1. Sign in to vercel.com with GitHub and import the repository.
2. Add an environment variable: `VITE_TMDB_API_KEY` = your key.
3. Click **Deploy**.

For Netlify: build command `npm run build`, publish directory `dist`, same environment variable.

## Project structure
```
src/
  api/tmdb.js       API calls and error messages
  hooks/            useFetch, useMovies, useDebounce
  components/       SearchBar, GenreFilter, MovieCard, Poster, Rating, Loader, ErrorMessage
  pages/            Home, MovieDetails, NotFound
```

## Notes
- TMDB search cannot filter by category, so during a search the category filter applies to the loaded results.
- Some internet providers block TMDB. If movies do not load, try another network.
- This is a front-end only app, so the API key is visible in the browser. Never commit `.env`.
- This product uses the TMDB API but is not endorsed or certified by TMDB.
