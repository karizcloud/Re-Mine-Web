import { getItem, setItem, removeItem } from './localStorage.js'

const USER_KEY = 'reMineDemoUser'
const AUTH_KEY = 'reMineDemoAuth'

export function saveDemoUser(user) {
  return setItem(USER_KEY, user)
}

export function getDemoUser() {
  const user = getItem(USER_KEY)
  return user && typeof user.email === 'string' && typeof user.password === 'string' ? user : null
}

export function isDemoAuthenticated() {
  return getItem(AUTH_KEY) === 'true' || getItem(AUTH_KEY) === true
}

export function setDemoAuthenticated() {
  return setItem(AUTH_KEY, 'true')
}

export function clearDemoSession() {
  return removeItem(AUTH_KEY)
}

export function resetDemoPassword(email, password) {
  const user = getDemoUser()
  if (!user || user.email.toLowerCase() !== email.trim().toLowerCase()) {
    return { ok: false, reason: 'account-not-found' }
  }
  if (!saveDemoUser({ ...user, password })) {
    return { ok: false, reason: 'storage-error' }
  }
  clearDemoSession()
  return { ok: true }
}
