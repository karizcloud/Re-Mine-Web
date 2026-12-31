import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Navbar } from '../../components/layout/Navbar.jsx'
import { BotanicalDecoration } from '../../components/landing/BotanicalDecoration.jsx'
import { ProgressStepper } from '../../components/device/ProgressStepper.jsx'
import { UploadSlot } from '../../components/upload/UploadSlot.jsx'
import { ImageGuidelines } from '../../components/upload/ImageGuidelines.jsx'
import { UPLOAD_SLOTS } from '../../data/constants.js'
import { useUpload } from '../../hooks/useUpload.js'
import '../../styles/upload.css'

export function DeviceSubmissionPage() {
  const navigate = useNavigate()
  const { uploads, errors, formError, selectImage, removeImage, validateAndSubmit } = useUpload()

  const submit = () => {
    validateAndSubmit(() => {
      navigate('/review')
    })
  }

  return (
    <div className="upload-page page-enter">
      <BotanicalDecoration variant="upload" />
      <Navbar />
      <main className="upload-main">
        <ProgressStepper />
        <h1 className="upload-title">Upload device images</h1>
        <p className="upload-intro">Add clear photos for accurate identification.</p>
        <div className="upload-layout">
          <section className="upload-slots" aria-label="Device image uploads">
            {UPLOAD_SLOTS.map((slot) => (
              <UploadSlot
                key={slot.id}
                slot={slot}
                value={uploads[slot.id]}
                error={errors[slot.id]}
                onSelect={selectImage}
                onRemove={removeImage}
              />
            ))}
          </section>
          <ImageGuidelines />
        </div>
        {formError && (
          <p className="form-error" role="alert">
            {formError}
          </p>
        )}
        <div className="upload-actions">
          <button type="button" className="primary-button" onClick={submit}>
            Continue <ArrowRight size={17} strokeWidth={1.8} />
          </button>
        </div>
      </main>
    </div>
  )
}
