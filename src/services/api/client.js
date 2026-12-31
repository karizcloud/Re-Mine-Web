// Centralized API Client
// Uses environment variable VITE_API_BASE_URL (defaults to http://localhost:8000/api)

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'

export async function apiClient(endpoint, { body, headers: customHeaders, ...customConfig } = {}) {
  const token = localStorage.getItem('reMineAuthToken')

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...customHeaders,
  }

  const config = {
    method: body ? 'POST' : 'GET',
    ...customConfig,
    headers,
  }

  if (body) {
    config.body = typeof body === 'string' ? body : JSON.stringify(body)
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, config)
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    const error = new Error(errorData.message || response.statusText || 'API Request failed')
    error.status = response.status
    error.data = errorData
    throw error
  }
  return await response.json()
}
