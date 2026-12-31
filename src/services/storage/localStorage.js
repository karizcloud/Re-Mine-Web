// Generic LocalStorage helper with exception handling and JSON serialization safety

export function getItem(key, defaultValue = null) {
  try {
    const item = localStorage.getItem(key)
    if (item === null) return defaultValue
    try {
      return JSON.parse(item)
    } catch {
      return item
    }
  } catch {
    return defaultValue
  }
}

export function setItem(key, value) {
  try {
    const serialized = typeof value === 'string' ? value : JSON.stringify(value)
    localStorage.setItem(key, serialized)
    return true
  } catch {
    return false
  }
}

export function removeItem(key) {
  try {
    localStorage.removeItem(key)
    return true
  } catch {
    return false
  }
}
