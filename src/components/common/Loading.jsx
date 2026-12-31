export function Loading({ message = 'Loading...' }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '200px',
        padding: '32px',
        color: 'var(--ink-muted, #5c6b64)',
      }}
    >
      <p>{message}</p>
    </div>
  )
}
