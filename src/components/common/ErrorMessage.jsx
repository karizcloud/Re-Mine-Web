export function ErrorMessage({ error }) {
  if (!error) return null
  const message = typeof error === 'string' ? error : error.message || 'An error occurred.'

  return (
    <p className="form-error" role="alert">
      {message}
    </p>
  )
}
