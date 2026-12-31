import { MaterialItem } from './MaterialItem.jsx'

export function MaterialList({ materials = [] }) {
  return (
    <div className="material-list">
      {materials.map(([name, relevance, found, color]) => (
        <MaterialItem key={name} name={name} relevance={relevance} found={found} color={color} />
      ))}
    </div>
  )
}
