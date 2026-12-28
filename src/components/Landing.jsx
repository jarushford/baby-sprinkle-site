import FlowerDivider from './FlowerDivider'
import { WISHLIST_URL } from '../config'

export default function Landing({ onStartForm }) {
  return (
    <div className="app">
      <header className="header">
        <h1>Baby Girl Rushford</h1>
        <p className="due-date">Due April 27th, 2027</p>
        <p className="deadline">Guesses are open through March 31st, 2027.</p>

        <FlowerDivider />

        <p className="intro">
          We’re growing to a family of four (Theo is already practicing being a
          big brother), plus our dog Kiva, and we’d love to celebrate with you
          from wherever you are. There’s no video call and no set time. Drop by
          and join in whenever it suits you.
        </p>

        <div className="btn-row">
          <button className="btn btn-primary" onClick={onStartForm}>
            Make your predictions
          </button>
          <a
            className="btn btn-outline"
            href={WISHLIST_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            See her wishlist
          </a>
        </div>

        <p className="gift-note">
          Gifts are not necessary. If you’d like to send something, we would
          love a book with a note inside, and diapers are a huge help!
        </p>
      </header>

      <div className="card">
        <h2>Join in any way you like</h2>
        <p>
          Guess her arrival, looks and personality, share advice on life with
          two, or leave a wish for our little girl. Every question is optional,
          and your presence in spirit is plenty.
        </p>
      </div>

      <h2 className="section-title">The prediction game</h2>
      <p className="section-desc">
        Make your predictions. Answer as many or as few as you like. The parents
        can see everyone’s answers. We’ll transfer your predictions onto
        keepsake cards and save them for her.
      </p>

      <div className="btn-row" style={{ marginTop: '0.5rem' }}>
        <button className="btn btn-primary" onClick={onStartForm}>
          Make your predictions
        </button>
      </div>

      <footer className="footer">With love · Baby Girl Rushford · 2027</footer>
    </div>
  )
}
