import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import StepLayout from '../../components/StepLayout.jsx'
import { useSignup } from '../../context/SignupContext.jsx'

export default function Account() {
  const { data, update } = useSignup()
  const nav = useNavigate()
  const [errors, setErrors] = useState({})
  const [show, setShow] = useState(false)

  const validate = () => {
    const e = {}
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = 'Enter a valid work email.'
    if (!data.fullName.trim()) e.fullName = 'Tell us your name.'
    if (!/^[a-z0-9-]{3,}$/.test(data.workspace)) e.workspace = 'Lowercase letters, numbers, dashes — min 3.'
    if (data.password.length < 8) e.password = 'At least 8 characters.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (ev) => {
    ev.preventDefault()
    if (validate()) nav('/signup/your-info')
  }

  const slug = (v) => v.toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 24)

  return (
    <StepLayout
      step={1}
      title="Create your workspace"
      subtitle="Two minutes to set up. Your 14-day Studio trial starts the moment you're in — no card needed."
    >
      <form onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="fullName">Full name</label>
          <input id="fullName" className={`input ${errors.fullName ? 'invalid' : ''}`} placeholder="Jordan Avery"
            value={data.fullName} onChange={(e) => update({ fullName: e.target.value })} />
          {errors.fullName && <span className="field-error">{errors.fullName}</span>}
        </div>

        <div className="field">
          <label htmlFor="email">Work email</label>
          <input id="email" type="email" className={`input ${errors.email ? 'invalid' : ''}`} placeholder="you@yourbusiness.com"
            value={data.email} onChange={(e) => update({ email: e.target.value })} />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="field">
          <label htmlFor="workspace">Workspace URL</label>
          <div className="input-group">
            <span className="input-prefix">pulsepro.app/</span>
            <input id="workspace" className={`input ${errors.workspace ? 'invalid' : ''}`} placeholder="your-business"
              value={data.workspace} onChange={(e) => update({ workspace: slug(e.target.value) })} />
          </div>
          {errors.workspace
            ? <span className="field-error">{errors.workspace}</span>
            : <span className="hint">This is where you and your team will sign in.</span>}
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <div className="input-group">
            <input id="password" type={show ? 'text' : 'password'} className={`input ${errors.password ? 'invalid' : ''}`}
              style={{ borderRadius: 'var(--radius)' }} placeholder="At least 8 characters"
              value={data.password} onChange={(e) => update({ password: e.target.value })} />
          </div>
          <button type="button" className="link-btn" onClick={() => setShow((s) => !s)}>{show ? 'Hide' : 'Show'} password</button>
          {errors.password && <span className="field-error">{errors.password}</span>}
        </div>

        <button type="submit" className="btn btn-primary btn-lg btn-block" style={{ marginTop: '0.6rem' }}>
          Continue →
        </button>

        <p className="faint center" style={{ marginTop: '1.2rem', fontSize: '0.85rem' }}>
          Already have a workspace? <a href="#" style={{ fontWeight: 600, color: 'var(--ink)' }}>Sign in</a>
        </p>
        <p className="faint center" style={{ marginTop: '0.5rem', fontSize: '0.78rem' }}>
          By continuing you agree to our <a href="#" style={{ textDecoration: 'underline' }}>Terms</a> and <a href="#" style={{ textDecoration: 'underline' }}>Privacy Policy</a>.
        </p>
      </form>

      <style>{`
        .link-btn { background: none; border: none; padding: 0; align-self: flex-start; font-size: 0.8rem; font-weight: 600; color: var(--ink-faint); text-decoration: underline; }
        .link-btn:hover { color: var(--ink); }
      `}</style>
    </StepLayout>
  )
}
