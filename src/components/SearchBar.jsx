import { useEffect, useRef, useState } from 'react'
import useDebounce from '../hooks/useDebounce.js'

export default function SearchBar({ value, onSearch }) {
  const [text, setText] = useState(value)
  const debounced = useDebounce(text)
  const lastSent = useRef(value)

  // Send the search after the user pauses typing
  useEffect(() => {
    const next = debounced.trim()
    if (next !== lastSent.current) {
      lastSent.current = next
      onSearch(next)
    }
  }, [debounced, onSearch])

  // Keep the box in sync with the URL (back button, logo click)
  useEffect(() => {
    if (value !== lastSent.current) {
      lastSent.current = value
      setText(value)
    }
  }, [value])

  return (
    <input
      type="search"
      className="search"
      placeholder="Search movies..."
      aria-label="Search movies"
      value={text}
      onChange={(e) => setText(e.target.value)}
    />
  )
}
