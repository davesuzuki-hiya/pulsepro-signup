import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StepLayout from '../../components/StepLayout.jsx'
import { useSignup, PLANS } from '../../context/SignupContext.jsx'

const TIER_ORDER = ['good', 'better', 'best']

export default function Plan() {
  const { data, update } = useSignup()
  const nav = useNavigate()
  const [errors, setErrors] = useState({})
  const annual = data.billing === 'annual'
  const plan = PLANS[data.plan] || PLANS.better
  const unit = annual ? Math.round(plan.price * 0.8) : plan.price
  const due = annual ? unit * 12 : unit

  const fmtCard = (v) => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
  const fmtExp = (v) => {
    const n = v.replace(/\D/g, '').slice(0, 4)
    return n.length >= 3 ? `${n.slice(0, 2)}/${n.slice(2)}` : n
  }

  const validate = () => {
    const e = {}
    if (!data.cardName.trim()) e.cardName = 'Name on card required.'
    if (data.cardNumber.replace(/\s/g, '').length < 15) e.cardNumber = 'Enter a valid card number.'
    if (!/^\d{2}\/\d{2}$/.test(data.cardExpiry)) e.cardExpiry = 'MM/YY'
    if (data.cardCvc.length < 3) e.cardCvc = 'CVC'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (ev) => {
    ev.preventDefault()
    if (validate()) nav('/signup/welcome')
  }

  return (
    <StepLayout
      step={4}
      title="Confirm your plan"
      subtitle="Your 14-day trial starts now. We won't charge the card until it ends — cancel anytime before then."
      aside={
        <div className="card summary">
          <span className="eyebrow">Order summary</span>
          <div className="summary-plan">
            <strong>{plan.name}</strong>
            <span className="muted">{plan.blurb}</span>
          </div>
          <div className="summary-line"><span>Per seat / mo</span><span>${unit}</span></div>
          <div className="summary-line"><span>Billing</span><span>{annual ? 'Annual' : 'Monthly'}</span></div>
          {annual && <div className="summary-line save"><span>Annual savings</span><span>−20%</span></div>}
          <div className="summary-line trial"><span>Due today</span><span>$0.00</span></div>
          <div className="summary-divider" />
          <div className="summary-line total"><span>After trial ends</span><span>${due}{annual ? '/yr' : '/mo'}</span></div>
          <p className="faint" style={{ fontSize: '0.76rem', marginTop: '0.8rem' }}>
            Trial ends {new Date(Date.now() + 14 * 864e5).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}. We'll email you 3 days before.
          </p>
        </div>
      }
    >
      <form onSubmit={submit} noValidate>
        <div className="field">
          <label>Choose your plan</label>
          <div className="plan-pick">
            {TIER_ORDER.map((id) => {
              const p = PLANS[id]
              const u = annual ? Math.round(p.price * 0.8) : p.price
              return (
                <button type="button" key={id} className={`plan-opt ${data.plan === id ? 'sel' : ''}`}
                  onClick={() => update({ plan: id })}>
                  <span className="plan-opt-name">{p.name}</span>
                  <span className="plan-opt-price">${u}<small>/seat·mo</small></span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="billing-mini">
          <span>Billing cycle</span>
          <div className="mini-toggle">
            <button type="button" className={!annual ? 'on' : ''} onClick={() => update({ billing: 'monthly' })}>Monthly</button>
            <button type="button" className={annual ? 'on' : ''} onClick={() => update({ billing: 'annual' })}>Annual −20%</button>
          </div>
        </div>

        <h3 style={{ fontSize: '1.3rem', margin: '1.8rem 0 1rem' }}>Payment details</h3>
        <div className="field">
          <label htmlFor="cardName">Name on card</label>
          <input id="cardName" className={`input ${errors.cardName ? 'invalid' : ''}`} placeholder="Jordan Avery"
            value={data.cardName} onChange={(e) => update({ cardName: e.target.value })} />
          {errors.cardName && <span className="field-error">{errors.cardName}</span>}
        </div>
        <div className="field">
          <label htmlFor="cardNumber">Card number</label>
          <input id="cardNumber" inputMode="numeric" className={`input ${errors.cardNumber ? 'invalid' : ''}`} placeholder="4242 4242 4242 4242"
            value={data.cardNumber} onChange={(e) => update({ cardNumber: fmtCard(e.target.value) })} />
          {errors.cardNumber && <span className="field-error">{errors.cardNumber}</span>}
        </div>
        <div className="grid-2">
          <div className="field">
            <label htmlFor="cardExpiry">Expiry</label>
            <input id="cardExpiry" inputMode="numeric" className={`input ${errors.cardExpiry ? 'invalid' : ''}`} placeholder="MM/YY"
              value={data.cardExpiry} onChange={(e) => update({ cardExpiry: fmtExp(e.target.value) })} />
            {errors.cardExpiry && <span className="field-error">{errors.cardExpiry}</span>}
          </div>
          <div className="field">
            <label htmlFor="cardCvc">CVC</label>
            <input id="cardCvc" inputMode="numeric" className={`input ${errors.cardCvc ? 'invalid' : ''}`} placeholder="123"
              value={data.cardCvc} onChange={(e) => update({ cardCvc: e.target.value.replace(/\D/g, '').slice(0, 4) })} />
            {errors.cardCvc && <span className="field-error">{errors.cardCvc}</span>}
          </div>
        </div>

        <div className="secure-note">🔒 Secured with 256-bit encryption. $0 due today — you're starting a free trial.</div>

        <div className="row" style={{ marginTop: '1rem' }}>
          <button type="button" className="btn btn-ghost btn-lg" onClick={() => nav('/signup/business')}>← Back</button>
          <button type="submit" className="btn btn-lime btn-lg" style={{ flex: 1 }}>Start my free trial →</button>
        </div>
      </form>

      <style>{`
        .plan-pick { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.6rem; }
        .plan-opt { display: flex; flex-direction: column; gap: 0.3rem; padding: 0.9rem; border-radius: var(--radius); border: 1.5px solid var(--line-strong); background: var(--card); text-align: left; transition: all .15s; }
        .plan-opt:hover { border-color: var(--ink-faint); }
        .plan-opt.sel { border-color: var(--forest); background: var(--forest); color: var(--paper); }
        .plan-opt-name { font-weight: 600; font-size: 0.95rem; }
        .plan-opt-price { font-family: var(--serif); font-size: 1.3rem; font-weight: 600; }
        .plan-opt-price small { font-family: var(--sans); font-size: 0.62rem; color: var(--ink-faint); font-weight: 400; }
        .plan-opt.sel small { color: rgba(246,243,234,0.7); }

        .billing-mini { display: flex; align-items: center; justify-content: space-between; margin-top: 1.1rem; font-size: 0.9rem; font-weight: 600; color: var(--ink-soft); }
        .mini-toggle { display: inline-flex; gap: 0.25rem; padding: 0.25rem; background: var(--paper-2); border: 1px solid var(--line); border-radius: 100px; }
        .mini-toggle button { border: none; background: transparent; padding: 0.4rem 0.85rem; border-radius: 100px; font-size: 0.82rem; font-weight: 600; color: var(--ink-soft); }
        .mini-toggle button.on { background: var(--forest); color: var(--paper); }

        .secure-note { margin-top: 1.2rem; padding: 0.8rem 1rem; background: var(--paper-2); border-radius: var(--radius); font-size: 0.82rem; color: var(--ink-soft); }

        .summary { padding: 1.5rem; }
        .summary-plan { margin: 0.8rem 0 1.2rem; }
        .summary-plan strong { display: block; font-family: var(--serif); font-size: 1.4rem; }
        .summary-plan span { font-size: 0.85rem; }
        .summary-line { display: flex; justify-content: space-between; font-size: 0.9rem; padding: 0.4rem 0; color: var(--ink-soft); }
        .summary-line.save { color: var(--lime-deep); font-weight: 600; }
        .summary-line.trial { font-weight: 600; color: var(--ink); }
        .summary-divider { height: 1px; background: var(--line); margin: 0.6rem 0; }
        .summary-line.total { font-family: var(--serif); font-size: 1.1rem; font-weight: 600; color: var(--ink); }
        @media (max-width: 520px) { .plan-pick { grid-template-columns: 1fr; } }
      `}</style>
    </StepLayout>
  )
}
