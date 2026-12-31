export function getErrorMessage(error) {
  if (typeof error === 'string') return error
  if (error && error.message) return error.message
  return 'An unexpected error occurred. Please try again.'
}
