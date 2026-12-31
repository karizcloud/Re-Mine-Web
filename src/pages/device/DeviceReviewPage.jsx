import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Info } from 'lucide-react'
import { Navbar } from '../../components/layout/Navbar.jsx'
import { ProgressStepper } from '../../components/device/ProgressStepper.jsx'
import { PrimaryButton } from '../../components/common/PrimaryButton.jsx'
import { getSubmissionMethod, loadDeviceSubmission } from '../../services/storage/submissionStorage.js'
import { loadManualDevice } from '../../services/storage/manualDeviceStorage.js'
import '../../styles/review.css'

export function DeviceReviewPage() {
  const navigate = useNavigate()
  const method = getSubmissionMethod()
  const images = loadDeviceSubmission()
  const manualDevice = loadManualDevice()
  const [error, setError] = useState('')

  const imageEntries = [
    ['front', 'Front'],
    ['back', 'Back'],
    ['side', 'Side'],
    ['label', 'Label'],
    ['damage', 'Damage'],
  ].filter(([id]) => images[id]?.dataUrl)

  const isImageSubmission = method === 'image' || (!method && imageEntries.length > 0 && !manualDevice)
  const isManualSubmission = method === 'manual' || (!method && !!manualDevice && imageEntries.length === 0)

  const analyze = () => {
    if (isImageSubmission && (!images.front?.dataUrl || !images.back?.dataUrl)) {
      setError('Front and back images are required before analysis.')
      return
    }
    if (
      isManualSubmission &&
      (!manualDevice?.brand || !manualDevice?.model || !manualDevice?.category || !manualDevice?.workingStatus)
    ) {
      setError('Complete the required device details before analysis.')
      return
    }
    navigate('/analysis')
  }

  if (!isImageSubmission && !(isManualSubmission && manualDevice)) {
    return (
      <div className="review-page page-enter">
        <Navbar />
        <main className="review-main">
          <div className="review-empty">
            <p className="eyebrow">NOTHING TO REVIEW</p>
            <h1>No submission found.</h1>
            <p>Start a device submission to continue.</p>
            <PrimaryButton to="/method-selection">Start again</PrimaryButton>
          </div>
        </main>
      </div>
    )
  }

  const detailEntries = [
    ['Brand', manualDevice?.brand],
    ['Model', manualDevice?.model],
    ['Category', manualDevice?.category],
    ['Storage / Specification', manualDevice?.specification || 'Not provided'],
    ['Approximate Age', manualDevice?.approximateAge || 'Not provided'],
    ['Working Status', manualDevice?.workingStatus],
  ]

  const editTo = isImageSubmission ? '/upload' : '/device-details'
  const trustMessage = isImageSubmission
    ? 'AI identification is based on the images provided. Internal components and physical conditions that are not visible cannot be confirmed remotely.'
    : 'Manual details provide an initial estimate. Actual condition and recoverable value may be confirmed during physical inspection.'

  return (
    <div className="review-page page-enter">
      <Navbar />
      <main className="review-main">
        <ProgressStepper currentLabel={isImageSubmission ? 'Upload' : 'Details'} currentStep={2} />
        <h1 className="review-title">Review your submission</h1>
        <p className="review-intro">Make sure everything looks right before we analyze your device.</p>
        <section className="review-content" aria-label="Submission summary">
          <div className="review-section-head">
            <h2>{isImageSubmission ? 'Device Photos' : 'Device Details'}</h2>
            <Link to={editTo} className="review-edit">
              Edit {isImageSubmission ? 'photos' : 'details'} <ArrowRight size={14} strokeWidth={1.7} />
            </Link>
          </div>
          {isImageSubmission ? (
            <div className="review-gallery">
              {imageEntries.map(([id, label]) => (
                <figure className="review-photo" key={id}>
                  <img src={images[id].dataUrl} alt={`${label} view of the submitted device`} />
                  <figcaption>{label}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <dl className="review-details">
              {detailEntries.map(([label, value]) => (
                <div className="review-detail" key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </section>
        <aside className="review-trust">
          <Info size={18} strokeWidth={1.7} aria-hidden="true" />
          <span>{trustMessage}</span>
        </aside>
        <p className="review-next">
          Next, we'll identify your device and determine its material recovery profile.
        </p>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <div className="review-actions">
          <Link className="back-action" to={editTo}>
            <ArrowLeft size={16} strokeWidth={1.7} />
            Back
          </Link>
          <button type="button" className="primary-button" onClick={analyze}>
            Analyze My Device <ArrowRight size={17} strokeWidth={1.8} />
          </button>
        </div>
      </main>
    </div>
  )
}
