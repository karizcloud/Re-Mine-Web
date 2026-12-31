export function AnalysisHeading({ eyebrow, title, copy, status }) {
  return (
    <section className="analysis-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{copy}</p>
      </div>
      {status && (
        <span className="analysis-status">
          <i />
          {status}
        </span>
      )}
    </section>
  )
}
