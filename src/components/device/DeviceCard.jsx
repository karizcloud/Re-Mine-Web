import { Check } from 'lucide-react'

export function DeviceCard({ assessment }) {
  const d = assessment?.device || {}
  const confidence = assessment?.analysis?.identificationConfidence || 'High'

  return (
    <div className="mini-device-card">
      <div className="device-portrait">
        <div className="phone-art">
          <i />
        </div>
      </div>
      <div>
        <p className="eyebrow">DEVICE CONTEXT</p>
        <h2>{d.name || 'Submitted device'}</h2>
        <p>
          {d.category || 'Electronic device'} · {d.year || 'Estimated'}
        </p>
        <span className="confidence-pill">
          <Check size={14} />
          {confidence} identification confidence
        </span>
      </div>
    </div>
  )
}
