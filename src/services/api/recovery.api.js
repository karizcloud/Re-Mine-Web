import * as assessmentStorage from '../storage/assessmentStorage.js'

/**
 * PROPOSED API ENDPOINTS:
 * GET /analyses/:id/recovery
 */

export async function getRecoveryProfileApi(_analysisId) {
  // Real backend: return await apiClient(`/analyses/${_analysisId}/recovery`)
  const assessment = assessmentStorage.loadAssessment()
  return {
    recovery: assessment.recovery,
    evidence: assessment.evidence,
  }
}
