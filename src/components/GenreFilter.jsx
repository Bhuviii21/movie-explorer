import { GENRES } from '../api/omdb.js'

export default function GenreFilter({ selected, onSelect }) {
  return (
    <div className="genres" role="group" aria-label="Filter by category">
      {['', ...GENRES].map((genre) => (
        <button
          key={genre || 'all'}
          className={genre === selected ? 'chip active' : 'chip'}
          aria-pressed={genre === selected}
          onClick={() => onSelect(genre)}
        >
          {genre || 'All'}
        </button>
      ))}
    </div>
  )
}