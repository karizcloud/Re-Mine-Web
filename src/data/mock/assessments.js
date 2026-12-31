// TEMPORARY MOCK DATA
// Replace with API response when backend integration is enabled.

import { MOCK_MATERIALS, MOCK_VALUATION_BREAKDOWN } from './materials.js'
import { MOCK_DEFAULT_DEVICE } from './devices.js'

export function createInitialMockAssessment(deviceOverride = null) {
  return {
    device: deviceOverride || MOCK_DEFAULT_DEVICE,
    submission: { method: 'image' },
    analysis: {
      status: 'processing',
      progress: 0,
      identificationConfidence: 'High',
    },
    materials: MOCK_MATERIALS,
    recovery: {
      potential: 'Moderate recovery potential',
      confidence: 'Medium',
    },
    evidence: {
      confidence: 'Medium-High',
    },
    valuation: {
      estimatedValue: '₹2,480',
      theoreticalValue: '₹3,120',
      breakdown: MOCK_VALUATION_BREAKDOWN,
    },
  }
}
