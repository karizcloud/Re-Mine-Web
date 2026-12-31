import * as submissionStorage from '../storage/submissionStorage.js'

/**
 * PROPOSED API ENDPOINTS:
 * POST /submissions
 * POST /submissions/images
 * GET  /submissions/:id
 */

export async function saveDeviceSubmissionApi(uploads) {
  // Real backend: await apiClient('/submissions', { body: uploads })
  const success = submissionStorage.saveDeviceSubmission(uploads)
  if (!success) throw new Error('Unable to save uploaded device images.')
  return { success: true, submission: uploads }
}

export async function getDeviceSubmissionApi() {
  // Real backend: return await apiClient('/submissions/current')
  return submissionStorage.loadDeviceSubmission()
}

export async function getSubmissionMethodApi() {
  return submissionStorage.getSubmissionMethod()
}
