export function DeviceVisual({ compact = false }) {
  return (
    <div
      className={`device-visual ${compact ? 'compact' : ''}`}
      role="img"
      aria-label="Close editorial visual of a damaged smartphone, with its recoverable components exposed"
    >
      <span className="visual-label">E-WASTE / 2026</span>
      <span className="shadow-ellipse" />
      <div className="phone">
        <span className="camera">
          <i />
          <i />
        </span>
        <span className="screen-crack crack-one" />
        <span className="screen-crack crack-two" />
        <span className="screen-sheen" />
      </div>
      <div className="circuit">
        <span />
        <span />
        <span />
        <span />
      </div>
      <span className="component component-one" />
      <span className="component component-two" />
      <span className="visual-caption">Damaged. Still valuable.</span>
    </div>
  )
}
