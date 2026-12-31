import { CheckCircle2 } from 'lucide-react'

export function ImageGuidelines() {
  return (
    <aside className="image-guidelines">
      <h2>Image Guidelines</h2>
      <ul>
        <li>
          <CheckCircle2 size={17} strokeWidth={1.7} aria-hidden="true" />
          Clear and well-lit images
        </li>
        <li>
          <CheckCircle2 size={17} strokeWidth={1.7} aria-hidden="true" />
          Include all sides when possible
        </li>
        <li>
          <CheckCircle2 size={17} strokeWidth={1.7} aria-hidden="true" />
          Avoid blurry photos
        </li>
      </ul>
    </aside>
  )
}
