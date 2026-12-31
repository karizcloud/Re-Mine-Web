import { useState, useEffect, useCallback } from 'react'
import { UPLOAD_SLOTS } from '../data/constants.js'
import * as submissionsApi from '../services/api/submissions.api.js'

export function useUpload() {
  const [uploads, setUploads] = useState(() => {
    const saved = submissionsApi.getDeviceSubmissionApi ? submissionStorageFallback() : {}
    return Object.fromEntries(UPLOAD_SLOTS.map(({ id }) => [id, saved[id] || null]))
  })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  useEffect(() => {
    submissionsApi.saveDeviceSubmissionApi(uploads).catch(() => {})
  }, [uploads])

  const selectImage = useCallback((id, event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setErrors((prev) => ({ ...prev, [id]: 'Please upload a JPG, PNG, or WebP image.' }))
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, [id]: 'Image must be smaller than 10 MB.' }))
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      setUploads((prev) => ({ ...prev, [id]: { dataUrl: reader.result, name: file.name } }))
      setErrors((prev) => ({ ...prev, [id]: undefined }))
      setFormError('')
    }
    reader.onerror = () => {
      setErrors((prev) => ({ ...prev, [id]: 'This image could not be read. Please try another file.' }))
    }
    reader.readAsDataURL(file)
  }, [])

  const removeImage = useCallback((id) => {
    setUploads((prev) => ({ ...prev, [id]: null }))
    setErrors((prev) => ({ ...prev, [id]: undefined }))
  }, [])

  const validateAndSubmit = useCallback((onSuccess) => {
    const nextErrors = {}
    if (!uploads.front) nextErrors.front = 'Front image is required.'
    if (!uploads.back) nextErrors.back = 'Back image is required.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return false

    try {
      submissionsApi.saveDeviceSubmissionApi(uploads)
      if (onSuccess) onSuccess()
      return true
    } catch {
      setFormError('Unable to save these images. Please use smaller image files.')
      return false
    }
  }, [uploads])

  return {
    uploads,
    errors,
    formError,
    selectImage,
    removeImage,
    validateAndSubmit,
  }
}

function submissionStorageFallback() {
  try {
    const stored = JSON.parse(localStorage.getItem('reMineDeviceSubmission'))
    return stored && typeof stored === 'object' ? stored : {}
  } catch {
    return {}
  }
}
