const BASE_URL = 'https://www.omdbapi.com/'
const API_KEY = import.meta.env.VITE_OMDB_API_KEY

// OMDb has no genre list, so the categories are fixed here
export const GENRES = [
  'Action', 'Adventure', 'Animation', 'Comedy', 'Crime',
  'Drama', 'Family', 'Fantasy', 'Horror', 'Romance', 'Sci-Fi', 'Thriller',
]

// OMDb has no "popular movies" endpoint, so this word fills the home page
export const DEFAULT_SEARCH = 'love'

// Saves movie details already loaded, to stay within the daily request limit
const cache = new Map()

// OMDb sends "N/A" for missing values
export function clean(value) {
  return value && value !== 'N/A' ? value : null
}

async function request(params, signal) {
  if (!API_KEY || API_KEY === 'your_api_key_here') {
    throw new Error('API key is missing. Add VITE_OMDB_API_KEY to your .env file and restart.')
  }

  const query = new URLSearchParams({ apikey: API_KEY, ...params })
  let response
  let data

  try {
    response = await fetch(`${BASE_URL}?${query}`, { signal })
    data = await response.json()
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new Error('Could not reach OMDb. Check your internet connection.')
  }

  // OMDb reports problems as { Response: "False", Error: "..." }
  if (data.Response === 'False' || !response.ok) {
    const error = new Error(data.Error || `Request failed (${response.status}).`)
    error.notFound = data.Error === 'Movie not found!'
    throw error
  }

  return data
}

export async function getMovieDetails(id, signal) {
  if (!cache.has(id)) {
    cache.set(id, await request({ i: id, plot: 'full' }, signal))
  }
  return cache.get(id)
}

export async function getMovies({ search, page }, signal) {
  let data
  try {
    data = await request({ s: search || DEFAULT_SEARCH, type: 'movie', page }, signal)
  } catch (error) {
    if (error.notFound) return { movies: [], total: 0 }
    throw error
  }

  // Search results have no rating or genre, so load the details of each movie
  const movies = await Promise.all(
    data.Search.map((item) =>
      getMovieDetails(item.imdbID, signal).catch((error) => {
        if (error.name === 'AbortError') throw error
        return item // show the basic card if one detail request fails
      }),
    ),
  )

  return { movies, total: Number(data.totalResults) }
}