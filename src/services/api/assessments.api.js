import * as assessmentStorage from '../storage/assessmentStorage.js'
import * as submissionStorage from '../storage/submissionStorage.js'
import * as manualStorage from '../storage/manualDeviceStorage.js'

/**
 * PROPOSED API ENDPOINTS:
 * GET /assessments
 * GET /assessments/:id
 */

export async function getAssessmentApi() {
  // Real backend: return await apiClient('/assessments/current')
  return assessmentStorage.loadAssessment()
}

export async function startNewAssessmentApi() {
  // Real backend: return await apiClient('/assessments/start', { method: 'POST' })
  assessmentStorage.clearAssessment()
  submissionStorage.clearDeviceSubmission()
  manualStorage.clearManualDevice()
  submissionStorage.clearSubmissionMethod()
  return assessmentStorage.startAssessment()
}
