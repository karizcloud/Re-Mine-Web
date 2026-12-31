import { getItem, setItem, removeItem } from './localStorage.js'
import { setSubmissionMethod } from './submissionStorage.js'

const MANUAL_DEVICE_KEY = 'reMineManualDevice'

export function saveManualDevice(device) {
  const success = setItem(MANUAL_DEVICE_KEY, device)
  if (success) {
    setSubmissionMethod('manual')
  }
  return success
}

export function loadManualDevice() {
  const device = getItem(MANUAL_DEVICE_KEY)
  return device && typeof device === 'object' ? device : null
}

export function clearManualDevice() {
  return removeItem(MANUAL_DEVICE_KEY)
}
