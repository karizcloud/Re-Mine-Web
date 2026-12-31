// TEMPORARY MOCK DATA
// Replace with API response when backend integration is enabled.

export const MOCK_MATERIALS = [
  ['Copper', 'High relevance', 'PCB traces · wiring · connectors', 'copper'],
  ['Aluminium', 'Medium relevance', 'Frame · structural components', 'aluminium'],
  ['Gold', 'Trace quantity', 'Connectors · PCB contacts', 'gold'],
  ['Silver', 'Trace quantity', 'Electronic contacts · circuit components', 'silver'],
  ['Rare earth elements', 'Potential presence', 'Speaker components · magnet assemblies', 'earth'],
]

export const MOCK_VALUATION_BREAKDOWN = [
  ['Copper', '18.4 g', '₹/kg reference', '₹1,040', '42%', 'copper'],
  ['Gold', 'Trace', 'Reference range', '₹770', '31%', 'gold'],
  ['Aluminium', '42.0 g', '₹/kg reference', '₹445', '18%', 'aluminium'],
  ['Silver', 'Trace', 'Reference range', '₹150', '6%', 'silver'],
  ['Other', 'Estimated mix', 'Reference range', '₹75', '3%', 'other'],
]

export const MOCK_EVIDENCE_SOURCES = [
  {
    title: 'Device technical specifications',
    type: 'Manufacturer / technical documentation',
  },
  {
    title: 'Material composition reference',
    type: 'Technical / scientific reference',
  },
  {
    title: 'Component material database',
    type: 'Research / industry reference',
  },
]
