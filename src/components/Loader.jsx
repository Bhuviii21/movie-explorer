export default function Loader({ text = 'Loading...' }) {
  return (
    <div className="status" role="status">
      <div className="spinner" />
      <p>{text}</p>
    </div>
  )
}
