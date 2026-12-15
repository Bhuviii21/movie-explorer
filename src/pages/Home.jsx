import { useCallback, useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import useMovies from '../hooks/useMovies.js'
import SearchBar from '../components/SearchBar.jsx'
import GenreFilter from '../components/GenreFilter.jsx'
import MovieCard from '../components/MovieCard.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

export default function Home() {
  // Search text and genre live in the URL, so Back and refresh keep them
  const [params, setParams] = useSearchParams()
  const search = params.get('q') ?? ''
  const genre = params.get('genre') ?? ''

  const { movies, loading, error, hasMore, loadMore, retry } = useMovies(search)

  const paramsRef = useRef(params)
  useEffect(() => {
    paramsRef.current = params
  }, [params])

  const updateParam = useCallback(
    (name, value) => {
      const next = new URLSearchParams(paramsRef.current)
      if (value) next.set(name, value)
      else next.delete(name)
      paramsRef.current = next
      setParams(next, { replace: true })
    },
    [setParams],
  )
  const handleSearch = useCallback((value) => updateParam('q', value), [updateParam])

  // OMDb cannot filter by genre, so filter the loaded results here
  const visible = genre
    ? movies.filter((m) => m.Genre?.split(', ').includes(genre))
    : movies

  return (
    <>
      <SearchBar value={search} onSearch={handleSearch} />
      <GenreFilter selected={genre} onSelect={(id) => updateParam('genre', id)} />

      <h1 className="heading">{search ? `Results for "${search}"` : 'Featured movies'}</h1>

      <div className="grid">
        {visible.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>

      {loading && <Loader text="Loading movies..." />}
      {error && <ErrorMessage message={error} onRetry={retry} />}

      {!loading && !error && visible.length === 0 && (
        <p className="status">
          No movies found.
          {hasMore && ' Try loading more results.'}
        </p>
      )}

      {!loading && !error && hasMore && (
        <div className="status">
          <button className="button" onClick={loadMore}>Load more</button>
        </div>
      )}
    </>
  )
}