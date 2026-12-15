import { useState } from 'react'
import { clean } from '../api/omdb.js'

export default function Poster({ src, title }) {
  const [failedSrc, setFailedSrc] = useState(null)

  // Some OMDb poster links are missing or broken
  if (!clean(src) || failedSrc === src) {
    return <div className="poster placeholder">No image</div>
  }
  return (
    <img
      className="poster"
      src={src}
      alt={`${title} poster`}
      loading="lazy"
      onError={() => setFailedSrc(src)}
    />
  )
}