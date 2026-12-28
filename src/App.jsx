import { useState } from 'react'
import './App.css'
import { GOOGLE_FORM, initialForm } from './config'
import Landing from './components/Landing'
import PredictionForm from './components/PredictionForm'
import Success from './components/Success'

function App() {
  const [view, setView] = useState('landing')
  const [form, setForm] = useState(initialForm)
  const [submitting, setSubmitting] = useState(false)

  function update(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)

    const data = new FormData()

    const simpleKeys = [
      'name', 'weight', 'length', 'hair', 'hairColor', 'eyeColor',
      'takesAfter', 'temperament', 'comparedSibling', 'kivaReaction',
      'momsTrait', 'dadsTrait', 'song', 'nameGuess', 'advice', 'wish',
    ]
    simpleKeys.forEach((key) => {
      if (form[key]) data.append(GOOGLE_FORM.entries[key], form[key])
    })

    if (form.birthDate) {
      const d = new Date(form.birthDate)
      if (!Number.isNaN(d.getTime())) {
        const id = GOOGLE_FORM.entries.birthDate
        data.append(`${id}_year`, String(d.getFullYear()))
        data.append(`${id}_month`, String(d.getMonth() + 1))
        data.append(`${id}_day`, String(d.getDate()))
      } else {
        data.append(GOOGLE_FORM.entries.birthDate, form.birthDate)
      }
    }

    if (form.birthTime) {
      const id = GOOGLE_FORM.entries.birthTime
      const match = form.birthTime.match(/(\d{1,2})\s*:\s*(\d{2})\s*(am|pm)?/i)
      if (match) {
        let hour = parseInt(match[1], 10)
        const minute = match[2]
        const ampm = (match[3] || '').toLowerCase()
        if (ampm === 'pm' && hour < 12) hour += 12
        if (ampm === 'am' && hour === 12) hour = 0
        data.append(`${id}_hour`, String(hour))
        data.append(`${id}_minute`, minute)
      } else {
        data.append(id, form.birthTime)
      }
    }

    try {
      await fetch(GOOGLE_FORM.action, {
        method: 'POST',
        mode: 'no-cors',
        body: data,
      })
      setView('success')
      setForm(initialForm)
    } catch (err) {
      console.error(err)
      setView('success')
    } finally {
      setSubmitting(false)
    }
  }

  if (view === 'success') {
    return <Success onBack={() => setView('landing')} />
  }

  if (view === 'form') {
    return (
      <PredictionForm
        form={form}
        update={update}
        onSubmit={handleSubmit}
        onBack={() => setView('landing')}
        submitting={submitting}
      />
    )
  }

  return <Landing onStartForm={() => setView('form')} />
}

export default App
