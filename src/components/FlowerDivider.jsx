import { FLOWERS } from '../config'

export default function FlowerDivider() {
  return (
    <div className="flower-row" aria-hidden="true">
      {FLOWERS.map((f, i) => (
        <span key={i} className="flower">
          {f}
        </span>
      ))}
    </div>
  )
}
