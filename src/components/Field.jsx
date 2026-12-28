export default function Field({ label, children, optional = true }) {
  return (
    <div className="field">
      <label>
        {label}
        {optional && <span className="optional-tag"> (optional)</span>}
      </label>
      {children}
    </div>
  )
}
