import { useEffect, useState } from 'react'

// Reusable data fetching hook: handles loading, error, retry and cancellation.
// `key` identifies the request; the fetch runs again whenever it changes.
export default function useFetch(fetcher, key) {
  const [state, setState] = useState({ key: null, data: null, error: null })
  const [attempt, setAttempt] = useState(0)
  const requestKey = `${key}#${attempt}`

  useEffect(() => {
    const controller = new AbortController()

    fetcher(controller.signal)
      .then((data) => setState({ key: requestKey, data, error: null }))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setState({ key: requestKey, data: null, error: error.message })
        }
      })

    // Cancel the old request so a slow response cannot overwrite a newer one
    return () => controller.abort()
    // fetcher is a new function each render, so requestKey controls re-running
  }, [requestKey])

  const loading = state.key !== requestKey

  return {
    data: loading ? null : state.data,
    error: loading ? null : state.error,
    loading,
    retry: () => setAttempt((n) => n + 1),
  }
}
