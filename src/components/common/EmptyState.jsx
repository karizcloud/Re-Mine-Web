import { PrimaryButton } from './PrimaryButton.jsx'

export function EmptyState({ eyebrow = 'NO DATA', title = 'No information found', message, actionTo, actionText }) {
  return (
    <div className="review-empty">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {message && <p>{message}</p>}
      {actionTo && actionText && <PrimaryButton to={actionTo}>{actionText}</PrimaryButton>}
    </div>
  )
}
