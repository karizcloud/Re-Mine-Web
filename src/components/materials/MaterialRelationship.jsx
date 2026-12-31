export function MaterialRelationship() {
  const relationships = [
    ['Printed circuit board', 'Copper', 'Gold', 'Silver'],
    ['Frame', 'Aluminium'],
    ['Battery', 'Lithium-based materials', 'Copper', 'Aluminium'],
    ['Speaker assembly', 'Rare earth elements', 'Copper'],
  ]

  return (
    <section className="relationship-section">
      <p className="eyebrow">COMPONENT INTELLIGENCE</p>
      <h2>Where materials come from</h2>
      <div className="relationship-grid">
        {relationships.map(([component, ...mats]) => (
          <div key={component}>
            <strong>{component}</strong>
            <span>→</span>
            <p>
              {mats.map((m) => (
                <em key={m}>{m}</em>
              ))}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
