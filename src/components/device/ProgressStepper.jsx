import { CheckCircle2 } from 'lucide-react'

export function ProgressStepper({ currentLabel = 'Upload', currentStep = 1 }) {
  return (
    <div className="progress-stepper" aria-label="Submission progress">
      <div
        className={`progress-step ${
          currentStep === 1 ? 'is-current' : currentStep > 1 ? 'is-complete' : ''
        }`}
      >
        <span className="progress-marker">
          {currentStep > 1 ? <CheckCircle2 size={13} aria-label="Completed" /> : '1'}
        </span>
        <span>01 {currentLabel}</span>
      </div>
      <span className="progress-line" />
      <div
        className={`progress-step ${
          currentStep === 2 ? 'is-current' : currentStep > 2 ? 'is-complete' : ''
        }`}
      >
        <span className="progress-marker">
          {currentStep > 2 ? <CheckCircle2 size={13} aria-label="Completed" /> : '2'}
        </span>
        <span>02 Review</span>
      </div>
      <span className="progress-line" />
      <div className={`progress-step ${currentStep === 3 ? 'is-current' : ''}`}>
        <span className="progress-marker">3</span>
        <span>03 Analyze</span>
      </div>
    </div>
  )
}
