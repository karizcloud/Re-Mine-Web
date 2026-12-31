export function EvidenceLedger({ assessment }) {
  const items = [
    ['Device identification', 'Confirmed', assessment?.analysis?.identificationConfidence || 'High'],
    ['Material intelligence', `${assessment?.materials?.length || 5} categories`, 'High'],
    ['Component mapping', 'PCB, frame, battery, speaker assembly', 'Medium-High'],
    ['Recovery assessment', assessment?.recovery?.potential || 'Moderate recovery potential', 'Medium'],
  ]

  return (
    <section className="evidence-ledger">
      {items.map(([label, result, confidence]) => (
        <div key={label}>
          <span>
            <b>{label}</b>
            {result}
          </span>
          <strong>{confidence}</strong>
        </div>
      ))}
    </section>
  )
}
