import { getItem, setItem, removeItem } from './localStorage.js'
import { loadManualDevice } from './manualDeviceStorage.js'
import { loadDeviceSubmission, getSubmissionMethod } from './submissionStorage.js'
import { createInitialMockAssessment } from '../../data/mock/assessments.js'

const KEY = 'reMineAssessment'

function getDeviceFromImages() {
  const images = loadDeviceSubmission()
  const label = images.label?.name || images.front?.name || ''
  const cleaned = label.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim()
  return {
    name: cleaned || 'Submitted device',
    category: 'Electronic device',
    year: 'Estimated',
    confidence: 'High',
  }
}

export function createAssessment() {
  const manual = loadManualDevice()
  const method = getSubmissionMethod()
  const device =
    method === 'manual' && manual
      ? {
          name: `${manual.brand} ${manual.model}`.trim(),
          category: manual.category,
          year: manual.approximateAge || 'Estimated',
          confidence: 'High',
        }
      : getDeviceFromImages()

  return createInitialMockAssessment(device)
}

export function loadAssessment() {
  const stored = getItem(KEY)
  return stored && stored.device && stored.materials ? stored : createAssessment()
}

export function saveAssessment(assessment) {
  return setItem(KEY, assessment)
}

export function startAssessment() {
  const assessment = createAssessment()
  saveAssessment(assessment)
  return assessment
}

export function clearAssessment() {
  return removeItem(KEY)
}
