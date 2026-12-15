import { useEffect, useState } from 'react'
import { getMovies } from '../api/omdb.js'

const PAGE_SIZE = 10 // OMDb returns 10 results per page
const initialState = { key: null, movies: [], page: 0, total: 0, error: null }

// Paginated movie list for the current search text
export default function useMovies(search) {
  const [request, setRequest] = useState({ key: search, page: 1, attempt: 0 })
  const [state, setState] = useState(initialState)

  // Start again from page 1 when the search changes
  if (request.key !== search) {
    setRequest({ key: search, page: 1, attempt: 0 })
  }

  useEffect(() => {
    const controller = new AbortController()
    const { key, page } = request

    getMovies({ search: key, page }, controller.signal)
      .then((data) => {
        setState((prev) => {
          const previous = page > 1 && prev.key === key ? prev.movies : []
          const seen = new Set(previous.map((m) => m.imdbID))
          const fresh = data.movies.filter((m) => {
            if (seen.has(m.imdbID)) return false
            seen.add(m.imdbID) // OMDb sometimes repeats a movie
            return true
          })
          return { key, movies: [...previous, ...fresh], page, total: data.total, error: null }
        })
      })
      .catch((error) => {
        if (error.name === 'AbortError') return
        setState((prev) => ({
          ...(prev.key === key ? prev : initialState),
          key,
          error: error.message,
        }))
      })

    return () => controller.abort()
  }, [request])

  const current = state.key === search ? state : initialState
  const loading =
    current.key === null || (!current.error && current.page < request.page)

  return {
    movies: current.movies,
    error: current.error,
    loading,
    hasMore: current.page < 100 && current.page * PAGE_SIZE < current.total,
    loadMore: () => setRequest((r) => ({ ...r, page: current.page + 1 })),
    retry: () => {
      setState((prev) => ({ ...prev, error: null }))
      setRequest((r) => ({ ...r, attempt: r.attempt + 1 }))
    },
  }
}