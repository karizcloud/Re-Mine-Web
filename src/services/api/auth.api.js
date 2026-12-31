import * as demoAuth from '../storage/demoAuthStorage.js'

/**
 * PROPOSED API ENDPOINTS:
 * POST /auth/login
 * POST /auth/register
 * POST /auth/logout
 * POST /auth/reset-password
 * GET  /auth/me
 */

export async function loginApi({ email, password }) {
  try {
    // Expected real call: return await apiClient('/auth/login', { body: { email, password } })
    const user = demoAuth.getDemoUser()
    if (!user || user.email.toLowerCase() !== email.trim().toLowerCase() || user.password !== password) {
      throw new Error('Incorrect email or password.')
    }
    demoAuth.setDemoAuthenticated()
    return { user, token: 'demo-token-123' }
  } catch (err) {
    if (err.message === 'Incorrect email or password.') throw err
    const user = demoAuth.getDemoUser()
    if (!user || user.email.toLowerCase() !== email.trim().toLowerCase() || user.password !== password) {
      throw new Error('Incorrect email or password.')
    }
    demoAuth.setDemoAuthenticated()
    return { user, token: 'demo-token-123' }
  }
}

export async function registerApi({ name, email, password }) {
  try {
    // Expected real call: return await apiClient('/auth/register', { body: { name, email, password } })
    const saved = demoAuth.saveDemoUser({ name: name.trim(), email: email.trim(), password })
    if (!saved) throw new Error('Unable to save account.')
    return { success: true }
  } catch {
    const saved = demoAuth.saveDemoUser({ name: name.trim(), email: email.trim(), password })
    if (!saved) throw new Error('Unable to save account.')
    return { success: true }
  }
}

export async function logoutApi() {
  try {
    // Expected real call: await apiClient('/auth/logout', { method: 'POST' })
    demoAuth.clearDemoSession()
    return { success: true }
  } catch {
    demoAuth.clearDemoSession()
    return { success: true }
  }
}

export async function resetPasswordApi(email, newPassword) {
  try {
    // Expected real call: await apiClient('/auth/reset-password', { body: { email, newPassword } })
    return demoAuth.resetDemoPassword(email, newPassword)
  } catch {
    return demoAuth.resetDemoPassword(email, newPassword)
  }
}

export async function getCurrentUserApi() {
  try {
    // Expected real call: return await apiClient('/auth/me')
    if (!demoAuth.isDemoAuthenticated()) return null
    return demoAuth.getDemoUser()
  } catch {
    if (!demoAuth.isDemoAuthenticated()) return null
    return demoAuth.getDemoUser()
  }
}
