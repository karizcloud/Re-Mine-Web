import * as assessmentStorage from '../storage/assessmentStorage.js'

/**
 * PROPOSED API ENDPOINTS:
 * POST /analyses
 * GET  /analyses/:id
 * GET  /analyses/:id/status
 */

export async function getAnalysisStatusApi(_analysisId) {
  // Real backend: return await apiClient(`/analyses/${_analysisId}/status`)
  const assessment = assessmentStorage.loadAssessment()
  return assessment.analysis
}

export async function updateAnalysisProgressApi(currentAssessment, nextProgress) {
  const isComplete = nextProgress >= 100
  const updated = {
    ...currentAssessment,
    analysis: {
      ...currentAssessment.analysis,
      progress: nextProgress,
      status: isComplete ? 'complete' : 'processing',
    },
  }
  assessmentStorage.saveAssessment(updated)
  return updated
}
