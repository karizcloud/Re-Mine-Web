import { useState, useCallback } from 'react'
import * as devicesApi from '../services/api/devices.api.js'

export function useDevice() {
  const [values, setValues] = useState({
    brand: '',
    model: '',
    category: '',
    specification: '',
    approximateAge: '',
    workingStatus: '',
  })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  const updateField = useCallback((event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
    setFormError('')
  }, [])

  const validateAndSubmit = useCallback((onSuccess) => {
    const nextErrors = {}
    if (!values.brand.trim()) nextErrors.brand = 'Please enter the device brand.'
    if (!values.model.trim()) nextErrors.model = 'Please enter the device model.'
    if (!values.category) nextErrors.category = 'Please select a device category.'
    if (!values.workingStatus) nextErrors.workingStatus = "Please select the device's working status."
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length) return false

    try {
      devicesApi.saveManualDeviceApi({
        ...values,
        brand: values.brand.trim(),
        model: values.model.trim(),
      })
      if (onSuccess) onSuccess()
      return true
    } catch {
      setFormError('Unable to save your device details. Please try again.')
      return false
    }
  }, [values])

  return {
    values,
    errors,
    formError,
    updateField,
    validateAndSubmit,
  }
}
