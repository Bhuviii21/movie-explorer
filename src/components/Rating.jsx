import { clean } from '../api/omdb.js'

// IMDb rating badge used on both the cards and the details page
export default function Rating({ value, votes }) {
  if (!clean(value)) return <span className="rating muted">Not rated</span>

  return (
    <span className="rating">
      ⭐ {value}/10
      {clean(votes) && <span className="muted"> ({votes} votes)</span>}
    </span>
  )
}