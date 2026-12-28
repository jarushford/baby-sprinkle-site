export default function Success({ onBack }) {
  return (
    <div className="app">
      <div className="success-msg">
        <h2>Thank you! 🌸</h2>
        <p>Your predictions are in!</p>
        <button className="back-link" onClick={onBack}>
          Back to the beginning
        </button>
      </div>
    </div>
  )
}
