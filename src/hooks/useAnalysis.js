import { useState, useEffect } from 'react'
import * as assessmentStorage from '../services/storage/assessmentStorage.js'
import * as analysesApi from '../services/api/analyses.api.js'

export function useAnalysis() {
  const [assessment, setAssessment] = useState(assessmentStorage.loadAssessment)

  useEffect(() => {
    if (assessment.analysis.status === 'complete') return

    const timer = setInterval(() => {
      setAssessment((current) => {
        const progress = Math.min(current.analysis.progress + 20, 100)
        const next = {
          ...current,
          analysis: {
            ...current.analysis,
            progress,
            status: progress === 100 ? 'complete' : 'processing',
          },
        }
        analysesApi.updateAnalysisProgressApi(current, progress)
        return next
      })
    }, 700)

    return () => clearInterval(timer)
  }, [assessment.analysis.status])

  return {
    assessment,
    isComplete: assessment.analysis.status === 'complete',
    progress: assessment.analysis.progress,
  }
}
