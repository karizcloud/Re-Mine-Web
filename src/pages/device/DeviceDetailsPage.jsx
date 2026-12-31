import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Info } from 'lucide-react'
import { Navbar } from '../../components/layout/Navbar.jsx'
import { BotanicalDecoration } from '../../components/landing/BotanicalDecoration.jsx'
import { ProgressStepper } from '../../components/device/ProgressStepper.jsx'
import {
  DEVICE_CATEGORIES,
  DEVICE_AGE_OPTIONS,
  DEVICE_WORKING_STATUS_OPTIONS,
} from '../../data/constants.js'
import { useDevice } from '../../hooks/useDevice.js'
import '../../styles/device-details.css'

export function DeviceDetailsPage() {
  const navigate = useNavigate()
  const { values, errors, formError, updateField, validateAndSubmit } = useDevice()

  const submit = (event) => {
    event.preventDefault()
    validateAndSubmit(() => {
      navigate('/review')
    })
  }

  const field = (name, label, options = null, placeholder = '') => (
    <div className="input-group">
      <label htmlFor={name}>{label}</label>
      {options ? (
        <select
          id={name}
          name={name}
          value={values[name]}
          onChange={updateField}
          aria-invalid={Boolean(errors[name])}
          aria-describedby={errors[name] ? `${name}-error` : undefined}
        >
          <option value="">Select an option</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={name}
          name={name}
          value={values[name]}
          onChange={updateField}
          placeholder={placeholder}
          aria-invalid={Boolean(errors[name])}
          aria-describedby={errors[name] ? `${name}-error` : undefined}
        />
      )}
      {errors[name] && (
        <p className="field-error" id={`${name}-error`}>
          {errors[name]}
        </p>
      )}
    </div>
  )

  return (
    <div className="device-details-page page-enter">
      <BotanicalDecoration variant="details" />
      <Navbar />
      <main className="device-details-main">
        <ProgressStepper currentLabel="Details" />
        <h1 className="device-details-title">Tell us about your device</h1>
        <p className="device-details-intro">
          Enter the details you know about your device to get an initial recovery estimate.
        </p>
        <form className="device-details-form" noValidate onSubmit={submit}>
          {field('brand', 'Brand', null, 'e.g. Apple, Samsung, Dell')}
          {field('model', 'Model', null, 'e.g. iPhone 11, Galaxy S21, Inspiron 15')}
          {field('category', 'Category', DEVICE_CATEGORIES)}
          {field('specification', 'Storage / Specification', null, 'e.g. 128 GB, 8 GB RAM, 1 TB')}
          {field('approximateAge', 'Approximate Age', DEVICE_AGE_OPTIONS)}
          {field('workingStatus', 'Working Status', DEVICE_WORKING_STATUS_OPTIONS)}

          <div className="device-notice">
            <Info size={18} strokeWidth={1.7} aria-hidden="true" />
            <div>
              <h2>About this estimate</h2>
              <p>
                Manual details provide an initial estimate. Actual condition and recoverable value
                may be confirmed during physical inspection.
              </p>
            </div>
          </div>

          {formError && (
            <p className="form-error" role="alert">
              {formError}
            </p>
          )}

          <div className="device-details-actions">
            <Link className="back-action" to="/method-selection">
              <ArrowLeft size={16} strokeWidth={1.7} />
              Back
            </Link>
            <button type="submit" className="primary-button">
              Continue <ArrowRight size={17} strokeWidth={1.8} />
            </button>
          </div>
        </form>
      </main>
    </div>
  )
}
