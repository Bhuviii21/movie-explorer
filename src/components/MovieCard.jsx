import { Link, useLocation } from 'react-router-dom'
import Poster from './Poster.jsx'
import Rating from './Rating.jsx'

export default function MovieCard({ movie }) {
  const location = useLocation()

  return (
    <Link to={`/movie/${movie.imdbID}`} state={{ from: location.search }} className="card">
      <Poster src={movie.Poster} title={movie.Title} />
      <div className="card-body">
        <h2>{movie.Title}</h2>
        <p className="muted">{movie.Year}</p>
        <Rating value={movie.imdbRating} />
      </div>
    </Link>
  )
}