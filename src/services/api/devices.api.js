import * as manualStorage from '../storage/manualDeviceStorage.js'

/**
 * PROPOSED API ENDPOINTS:
 * POST /devices
 * GET  /devices/:id
 */

export async function saveManualDeviceApi(deviceData) {
  // Real backend: await apiClient('/devices', { body: deviceData })
  const success = manualStorage.saveManualDevice(deviceData)
  if (!success) throw new Error('Unable to save manual device details.')
  return { success: true, device: deviceData }
}

export async function getManualDeviceApi() {
  // Real backend: return await apiClient('/devices/current')
  return manualStorage.loadManualDevice()
}
