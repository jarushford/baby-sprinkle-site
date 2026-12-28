import Field from './Field'
import { OPTIONS } from '../config'

export default function PredictionForm({ form, update, onSubmit, onBack, submitting }) {
  return (
    <div className="app">
      <header className="header" style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.9rem' }}>Make your predictions</h1>
        <p className="deadline" style={{ marginBottom: 0 }}>
          Answer as many or as few as you like
        </p>
      </header>

      <form onSubmit={onSubmit}>
        <div className="card form-section">
          <h3 className="form-section-title">Who’s guessing?</h3>
          <Field label="Your name" optional={false}>
            <input
              type="text"
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              placeholder="Your name"
              required
            />
          </Field>
        </div>

        <div className="card form-section">
          <h3 className="form-section-title">The arrival</h3>
          <div className="field-row">
            <Field label="Birth date">
              <input
                type="date"
                value={form.birthDate}
                onChange={(e) => update('birthDate', e.target.value)}
              />
            </Field>
            <Field label="Time of birth">
              <input
                type="text"
                value={form.birthTime}
                onChange={(e) => update('birthTime', e.target.value)}
                placeholder="e.g. 3:00 pm"
              />
            </Field>
          </div>
          <div className="field-row">
            <Field label="Weight">
              <input
                type="text"
                value={form.weight}
                onChange={(e) => update('weight', e.target.value)}
                placeholder="e.g. 7 lb 8 oz"
              />
            </Field>
            <Field label="Length">
              <input
                type="text"
                value={form.length}
                onChange={(e) => update('length', e.target.value)}
                placeholder="e.g. 20 in"
              />
            </Field>
          </div>
        </div>

        <div className="card form-section">
          <h3 className="form-section-title">The looks</h3>
          <Field label="Hair">
            <select value={form.hair} onChange={(e) => update('hair', e.target.value)}>
              <option value="">Choose one</option>
              {OPTIONS.hair.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </Field>
          <Field label="Hair color">
            <select value={form.hairColor} onChange={(e) => update('hairColor', e.target.value)}>
              <option value="">Choose one</option>
              {OPTIONS.hairColor.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </Field>
          <Field label="Eye color">
            <select value={form.eyeColor} onChange={(e) => update('eyeColor', e.target.value)}>
              <option value="">Choose one</option>
              {OPTIONS.eyeColor.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </Field>
          <Field label="Takes after">
            <select value={form.takesAfter} onChange={(e) => update('takesAfter', e.target.value)}>
              <option value="">Choose one</option>
              {OPTIONS.takesAfter.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </Field>
        </div>

        <div className="card form-section">
          <h3 className="form-section-title">The personality</h3>
          <Field label="Temperament">
            <select value={form.temperament} onChange={(e) => update('temperament', e.target.value)}>
              <option value="">Choose one</option>
              {OPTIONS.temperament.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </Field>
          <Field label="Compared with big sibling">
            <select
              value={form.comparedSibling}
              onChange={(e) => update('comparedSibling', e.target.value)}
            >
              <option value="">Choose one</option>
              {OPTIONS.comparedSibling.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </Field>
        </div>

        <div className="card form-section">
          <h3 className="form-section-title">Kiva’s reaction (our dog)</h3>
          <Field label="How will Kiva react to her?">
            <select
              value={form.kivaReaction}
              onChange={(e) => update('kivaReaction', e.target.value)}
            >
              <option value="">Choose one</option>
              {OPTIONS.kivaReaction.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </Field>
        </div>

        <div className="card form-section">
          <h3 className="form-section-title">For the family</h3>
          <Field label="I hope she gets Mom’s">
            <input
              type="text"
              value={form.momsTrait}
              onChange={(e) => update('momsTrait', e.target.value)}
              placeholder="e.g. eyes, smile, kindness…"
            />
          </Field>
          <Field label="I hope she gets Dad’s">
            <input
              type="text"
              value={form.dadsTrait}
              onChange={(e) => update('dadsTrait', e.target.value)}
              placeholder="e.g. height, humor, hair…"
            />
          </Field>
          <Field label="A song for her playlist">
            <input
              type="text"
              value={form.song}
              onChange={(e) => update('song', e.target.value)}
              placeholder="Song and artist"
            />
          </Field>
          <Field label="Name or first initial guess">
            <input
              type="text"
              value={form.nameGuess}
              onChange={(e) => update('nameGuess', e.target.value)}
              placeholder="Full name or initial"
            />
          </Field>
          <Field label="Advice on life with two">
            <textarea
              value={form.advice}
              onChange={(e) => update('advice', e.target.value)}
              placeholder="Any wisdom for the new parents…"
            />
          </Field>
          <Field label="A wish for the baby">
            <textarea
              value={form.wish}
              onChange={(e) => update('wish', e.target.value)}
              placeholder="A hope or blessing for her…"
            />
          </Field>
        </div>

        <div className="submit-wrap">
          <button type="submit" className="btn-submit" disabled={submitting}>
            {submitting ? 'Sending…' : 'Send my guesses'}
          </button>
          <br />
          <button type="button" className="back-link" onClick={onBack}>
            ← Back
          </button>
        </div>
      </form>
    </div>
  )
}
