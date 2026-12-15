import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="status">
      <h1>404 – Page not found</h1>
      <Link to="/" className="back">Go to home page</Link>
    </div>
  )
}
