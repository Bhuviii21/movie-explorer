export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="status error" role="alert">
      <p>{message}</p>
      {onRetry && <button className="button" onClick={onRetry}>Try again</button>}
    </div>
  )
}
