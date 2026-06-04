import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StepLayout from '../../components/StepLayout.jsx'
import { useSignup } from '../../context/SignupContext.jsx'

const TITLES = ['Founder / Owner', 'Operations', 'Office Manager', 'Account Manager', 'Solo Practitioner', 'Other']

export default function YourInfo() {
  const { data, update } = useSignup()
  const nav = useNavigate()
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!data.jobTitle) e.jobTitle = 'Pick the closest fit.'
    if (data.businessPhone.replace(/\D/g, '').length < 10) e.businessPhone = 'Enter a valid business phone.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (ev) => {
    ev.preventDefault()
    if (validate()) nav('/signup/business')
  }

  return (
    <StepLayout
      step={2}
      title="A little about you"
      subtitle="This helps us tailor your workspace and default cadence templates to how you work."
    >
      <form onSubmit={submit} noValidate>
        <div className="field">
          <label>What's your role?</label>
          <div className="choice-grid">
            {TITLES.map((t) => (
              <button type="button" key={t} className={`choice ${data.jobTitle === t ? 'sel' : ''}`}
                onClick={() => update({ jobTitle: t })}>
                {t}
              </button>
            ))}
          </div>
          {errors.jobTitle && <span className="field-error">{errors.jobTitle}</span>}
        </div>

        <div className="field">
          <label htmlFor="phone">Business phone number</label>
          <input id="phone" type="tel" className={`input ${errors.businessPhone ? 'invalid' : ''}`} placeholder="(555) 123-4567"
            value={data.businessPhone} onChange={(e) => update({ businessPhone: e.target.value })} />
          {errors.businessPhone
            ? <span className="field-error">{errors.businessPhone}</span>
            : <span className="hint">We use this for branded reminders and account security. Never shared.</span>}
        </div>

        <div className="row" style={{ marginTop: '0.6rem' }}>
          <button type="button" className="btn btn-ghost btn-lg" onClick={() => nav('/signup')}>← Back</button>
          <button type="submit" className="btn btn-primary btn-lg" style={{ flex: 1 }}>Continue →</button>
        </div>
      </form>

      <style>{`
        .choice-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.7rem; }
        .choice { text-align: left; padding: 0.85rem 1rem; border-radius: var(--radius); border: 1.5px solid var(--line-strong); background: var(--card); font-size: 0.92rem; font-weight: 500; color: var(--ink-soft); transition: all .15s; }
        .choice:hover { border-color: var(--ink-faint); }
        .choice.sel { border-color: var(--forest); background: var(--forest); color: var(--paper); box-shadow: var(--shadow-sm); }
        @media (max-width: 520px) { .choice-grid { grid-template-columns: 1fr; } }
      `}</style>
    </StepLayout>
  )
}
