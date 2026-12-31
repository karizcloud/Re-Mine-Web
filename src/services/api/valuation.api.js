import * as assessmentStorage from '../storage/assessmentStorage.js'

/**
 * PROPOSED API ENDPOINTS:
 * GET /analyses/:id/valuation
 */

export async function getValuationApi(_analysisId) {
  // Real backend: return await apiClient(`/analyses/${_analysisId}/valuation`)
  const assessment = assessmentStorage.loadAssessment()
  return assessment.valuation
}
