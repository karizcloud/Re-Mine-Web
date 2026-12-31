import { CheckCircle2, Trash2 } from 'lucide-react'

export function UploadSlot({ slot, value, error, onSelect, onRemove }) {
  const Icon = slot.icon
  const inputId = `upload-${slot.id}`

  return (
    <div className={`upload-slot ${error ? 'is-error' : ''}`}>
      {value ? (
        <div className="slot-preview">
          <img src={value.dataUrl} alt={`${slot.label} device preview`} />
          <div className="slot-preview-meta">
            <span className="slot-status">
              <CheckCircle2 size={13} aria-hidden="true" />
              {slot.label} added
            </span>
            <span className="slot-preview-actions">
              <label htmlFor={inputId}>Replace</label>
              <button
                type="button"
                onClick={() => onRemove(slot.id)}
                aria-label={`Remove ${slot.label} image`}
              >
                <Trash2 size={14} aria-hidden="true" />
              </button>
            </span>
          </div>
          <input
            id={inputId}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(event) => onSelect(slot.id, event)}
          />
        </div>
      ) : (
        <label className="upload-slot-label" htmlFor={inputId}>
          <Icon size={29} strokeWidth={1.35} aria-hidden="true" />
          <strong>{slot.label}</strong>
          <span>{slot.required ? 'Required' : 'Optional'}</span>
          <input
            id={inputId}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(event) => onSelect(slot.id, event)}
          />
        </label>
      )}
      {error && (
        <p className="slot-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
