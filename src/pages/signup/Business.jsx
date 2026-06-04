import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StepLayout from '../../components/StepLayout.jsx'
import { useSignup } from '../../context/SignupContext.jsx'

const INDUSTRIES = ['Professional services', 'Health & wellness', 'Home services', 'Beauty & salons', 'Consulting / Agency', 'Finance & accounting', 'Real estate', 'Education & coaching', 'Other']
const SIZES = ['Just me', '2–5', '6–20', '21–50', '51–200', '200+']
const COUNTRIES = ['United States', 'Canada', 'United Kingdom', 'Australia', 'Ireland', 'New Zealand', 'Germany', 'France', 'Other']

export default function Business() {
  const { data, update } = useSignup()
  const nav = useNavigate()
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!data.businessName.trim()) e.businessName = 'Required.'
    if (!data.industry) e.industry = 'Pick one.'
    if (!data.employees) e.employees = 'Pick one.'
    if (!data.country) e.country = 'Pick one.'
    if (!data.address.trim()) e.address = 'Required.'
    if (!data.city.trim()) e.city = 'Required.'
    if (!data.postal.trim()) e.postal = 'Required.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (ev) => {
    ev.preventDefault()
    if (validate()) nav('/signup/plan')
  }

  return (
    <StepLayout
      step={3}
      title="Tell us about your business"
      subtitle="We use this to brand your reminders, set the right defaults, and keep billing compliant."
    >
      <form onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="bizname">Business name</label>
          <input id="bizname" className={`input ${errors.businessName ? 'invalid' : ''}`} placeholder="Northlight Studio"
            value={data.businessName} onChange={(e) => update({ businessName: e.target.value })} />
          {errors.businessName && <span className="field-error">{errors.businessName}</span>}
        </div>

        <div className="grid-2">
          <div className="field">
            <label htmlFor="industry">Industry</label>
            <select id="industry" className={`select ${errors.industry ? 'invalid' : ''}`}
              value={data.industry} onChange={(e) => update({ industry: e.target.value })}>
              <option value="">Select industry…</option>
              {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
            </select>
            {errors.industry && <span className="field-error">{errors.industry}</span>}
          </div>
          <div className="field">
            <label htmlFor="employees">Number of employees</label>
            <select id="employees" className={`select ${errors.employees ? 'invalid' : ''}`}
              value={data.employees} onChange={(e) => update({ employees: e.target.value })}>
              <option value="">Select size…</option>
              {SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            {errors.employees && <span className="field-error">{errors.employees}</span>}
          </div>
        </div>

        <div className="field">
          <label htmlFor="country">Country</label>
          <select id="country" className={`select ${errors.country ? 'invalid' : ''}`}
            value={data.country} onChange={(e) => update({ country: e.target.value })}>
            <option value="">Select country…</option>
            {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.country && <span className="field-error">{errors.country}</span>}
        </div>

        <div className="field">
          <label htmlFor="address">Business address</label>
          <input id="address" className={`input ${errors.address ? 'invalid' : ''}`} placeholder="Street address"
            value={data.address} onChange={(e) => update({ address: e.target.value })} />
          {errors.address && <span className="field-error">{errors.address}</span>}
        </div>

        <div className="grid-2">
          <div className="field">
            <label htmlFor="city">City</label>
            <input id="city" className={`input ${errors.city ? 'invalid' : ''}`} placeholder="City"
              value={data.city} onChange={(e) => update({ city: e.target.value })} />
            {errors.city && <span className="field-error">{errors.city}</span>}
          </div>
          <div className="field">
            <label htmlFor="postal">State / Postal code</label>
            <input id="postal" className={`input ${errors.postal ? 'invalid' : ''}`} placeholder="ZIP / Postal"
              value={data.postal} onChange={(e) => update({ postal: e.target.value })} />
            {errors.postal && <span className="field-error">{errors.postal}</span>}
          </div>
        </div>

        <div className="row" style={{ marginTop: '0.6rem' }}>
          <button type="button" className="btn btn-ghost btn-lg" onClick={() => nav('/signup/your-info')}>← Back</button>
          <button type="submit" className="btn btn-primary btn-lg" style={{ flex: 1 }}>Continue to plan →</button>
        </div>
      </form>
    </StepLayout>
  )
}
