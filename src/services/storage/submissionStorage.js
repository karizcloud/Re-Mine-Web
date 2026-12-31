import { getItem, setItem, removeItem } from './localStorage.js'

const SUBMISSION_KEY = 'reMineDeviceSubmission'
const METHOD_KEY = 'reMineSubmissionMethod'

export function getSubmissionMethod() {
  const method = getItem(METHOD_KEY)
  return method === 'image' || method === 'manual' ? method : null
}

export function setSubmissionMethod(method) {
  return setItem(METHOD_KEY, method)
}

export function clearSubmissionMethod() {
  return removeItem(METHOD_KEY)
}

export function loadDeviceSubmission() {
  const submission = getItem(SUBMISSION_KEY)
  return submission && typeof submission === 'object' ? submission : {}
}

export function saveDeviceSubmission(submission) {
  const success = setItem(SUBMISSION_KEY, submission)
  if (success && Object.values(submission).some(Boolean)) {
    setSubmissionMethod('image')
  }
  return success
}

export function clearDeviceSubmission() {
  return removeItem(SUBMISSION_KEY)
}
