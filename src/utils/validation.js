export function validateEmail(email) {
  if (!email || !email.trim()) return 'Enter your email address.'
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) return 'Enter a valid email address.'
  return null
}

export function validatePassword(password, minLength = 1) {
  if (!password) return 'Enter your password.'
  if (password.length < minLength) return `Password must be at least ${minLength} characters.`
  return null
}
