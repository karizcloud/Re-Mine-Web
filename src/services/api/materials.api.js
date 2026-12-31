import * as assessmentStorage from '../storage/assessmentStorage.js'

/**
 * PROPOSED API ENDPOINTS:
 * GET /analyses/:id/materials
 * GET /materials/:id
 */

export async function getMaterialsApi(_analysisId) {
  // Real backend: return await apiClient(`/analyses/${_analysisId}/materials`)
  const assessment = assessmentStorage.loadAssessment()
  return assessment.materials || []
}
