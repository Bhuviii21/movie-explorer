import { useEffect } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { clean, getMovieDetails } from '../api/omdb.js'
import useFetch from '../hooks/useFetch.js'
import Poster from '../components/Poster.jsx'
import Rating from '../components/Rating.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

export default function MovieDetails() {
  const { id } = useParams()
  const location = useLocation()
  const backTo = `/${location.state?.from ?? ''}`
  const { data: movie, loading, error, retry } = useFetch(
    (signal) => getMovieDetails(id, signal),
    id,
  )

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  const genres = clean(movie?.Genre)?.split(', ') ?? []

  return (
    <>
      <Link to={backTo} className="back">← Back to movies</Link>

      {loading && <Loader text="Loading details..." />}
      {error && <ErrorMessage message={error} onRetry={retry} />}

      {movie && (
        <article className="details">
          <Poster src={movie.Poster} title={movie.Title} />
          <div>
            <h1>{movie.Title}</h1>
            <Rating value={movie.imdbRating} votes={movie.imdbVotes} />
            <p className="muted">
              {[movie.Released, movie.Runtime, movie.Rated, movie.Language]
                .filter(clean)
                .join(' • ')}
            </p>
            <div className="genres">
              {genres.map((g) => (
                <Link key={g} to={`/?genre=${encodeURIComponent(g)}`} className="chip">{g}</Link>
              ))}
            </div>
            <h2>Plot</h2>
            <p>{clean(movie.Plot) || 'No plot available.'}</p>
            {clean(movie.Director) && <p><strong>Director:</strong> {movie.Director}</p>}
            {clean(movie.Actors) && <p><strong>Cast:</strong> {movie.Actors}</p>}
            {clean(movie.Awards) && <p><strong>Awards:</strong> {movie.Awards}</p>}
          </div>
        </article>
      )}
    </>
  )
}