import { useState, useEffect, useCallback } from 'react'
import * as assessmentsApi from '../services/api/assessments.api.js'

export function useAssessment() {
  const [assessment, setAssessment] = useState(() => {
    return assessmentsApi.getAssessmentApi()
  })
  const [loading, setLoading] = useState(false)

  const refreshAssessment = useCallback(async () => {
    setLoading(true)
    try {
      const data = await assessmentsApi.getAssessmentApi()
      setAssessment(data)
    } finally {
      setLoading(false)
    }
  }, [])

  const startNewAnalysis = useCallback(async () => {
    setLoading(true)
    try {
      const newAssessment = await assessmentsApi.startNewAssessmentApi()
      setAssessment(newAssessment)
      return newAssessment
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshAssessment()
  }, [refreshAssessment])

  return {
    assessment,
    loading,
    refreshAssessment,
    startNewAnalysis,
  }
}
