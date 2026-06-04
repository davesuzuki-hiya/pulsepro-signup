import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SiteNav from '../components/SiteNav.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import { useSignup, PLANS } from '../context/SignupContext.jsx'

const TIERS = [
  {
    id: 'good', tag: 'Good', name: 'Solo', price: 19,
    blurb: 'For independents getting their follow-up organized.',
    features: ['1 seat', '250 active clients', '3 cadence templates', 'Email reminders', 'Client timeline', 'Community support'],
  },
  {
    id: 'better', tag: 'Better', name: 'Studio', price: 49, featured: true,
    blurb: 'For small teams that run on rhythm.',
    features: ['Up to 5 seats', '2,000 active clients', 'Unlimited cadences', 'Email + SMS reminders', 'Branded caller ID', 'Calendar & CRM sync', 'Priority support'],
  },
  {
    id: 'best', tag: 'Best', name: 'Scale', price: 99,
    blurb: 'For busy practices that can never miss.',
    features: ['Unlimited seats', 'Unlimited clients', 'Advanced branching logic', 'Two-way reminders + auto-stop', 'Team analytics & SLAs', 'API & webhooks', 'Dedicated success manager'],
  },
]

export default function Pricing() {
  const nav = useNavigate()
  const { update } = useSignup()
  const [annual, setAnnual] = useState(false)

  const choose = (id) => {
    update({ plan: id, billing: annual ? 'annual' : 'monthly' })
    nav('/signup')
  }

  return (
    <>
      <SiteNav />

      <section className="section pricing-top">
        <div className="wrap center">
          <span className="eyebrow">Pricing</span>
          <h1 className="display" style={{ fontSize: 'clamp(2.4rem,5vw,4rem)', margin: '0.6rem 0 1rem' }}>
            Simple plans that<br /><span className="serif-italic">scale with your rhythm.</span>
          </h1>
          <p className="lede" style={{ marginInline: 'auto' }}>Start free for 14 days. No card required. Change or cancel anytime.</p>

          <div className="billing-toggle">
            <button className={!annual ? 'on' : ''} onClick={() => setAnnual(false)}>Monthly</button>
            <button className={annual ? 'on' : ''} onClick={() => setAnnual(true)}>Annual <span className="save">−20%</span></button>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap tier-grid">
          {TIERS.map((t) => {
            const price = annual ? Math.round(t.price * 0.8) : t.price
            return (
              <article key={t.id} className={`tier card ${t.featured ? 'featured' : ''}`}>
                {t.featured && <span className="tier-badge">Most popular</span>}
                <span className="tier-tag">{t.tag}</span>
                <h3 className="tier-name">{t.name}</h3>
                <p className="tier-blurb muted">{t.blurb}</p>
                <div className="tier-price">
                  <span className="amt">${price}</span>
                  <span className="per">/seat · mo</span>
                </div>
                {annual && <p className="faint" style={{ fontSize: '0.78rem' }}>billed annually</p>}
                <button
                  className={`btn btn-block ${t.featured ? 'btn-lime' : 'btn-ghost'}`}
                  style={{ margin: '1.3rem 0 1.4rem' }}
                  onClick={() => choose(t.id)}
                >
                  Start with {t.name}
                </button>
                <ul className="tier-feats">
                  {t.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </article>
            )
          })}
        </div>

        <div className="wrap">
          <div className="enterprise card">
            <div>
              <h3 style={{ fontSize: '1.4rem' }}>Need more than Scale?</h3>
              <p className="muted">Custom volume, SSO, and procurement for franchises and multi-location teams.</p>
            </div>
            <button className="btn btn-primary">Talk to sales</button>
          </div>
        </div>
      </section>

      <SiteFooter />

      <style>{`
        .pricing-top { padding-bottom: 2.5rem; }
        .billing-toggle { display: inline-flex; gap: 0.3rem; margin-top: 2rem; padding: 0.3rem; background: var(--paper-2); border: 1px solid var(--line); border-radius: 100px; }
        .billing-toggle button { border: none; background: transparent; padding: 0.55rem 1.3rem; border-radius: 100px; font-weight: 600; font-size: 0.92rem; color: var(--ink-soft); }
        .billing-toggle button.on { background: var(--forest); color: var(--paper); }
        .save { font-family: var(--mono); font-size: 0.7rem; color: var(--lime-deep); margin-left: 0.3rem; }
        .billing-toggle button.on .save { color: var(--lime); }

        .tier-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.4rem; align-items: start; margin-bottom: 1.4rem; }
        .tier { padding: 2rem 1.8rem; position: relative; transition: transform .25s, box-shadow .25s; }
        .tier:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
        .tier.featured { background: var(--forest); color: var(--paper); border-color: var(--forest); box-shadow: var(--shadow-lg); transform: translateY(-8px); }
        .tier.featured:hover { transform: translateY(-12px); }
        .tier-badge { position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: var(--lime); color: var(--forest); font-family: var(--mono); font-size: 0.68rem; letter-spacing: 0.1em; text-transform: uppercase; padding: 0.3rem 0.8rem; border-radius: 100px; font-weight: 600; }
        .tier-tag { font-family: var(--mono); font-size: 0.74rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--lime-deep); }
        .tier.featured .tier-tag { color: var(--lime); }
        .tier-name { font-size: 1.8rem; margin: 0.3rem 0 0.5rem; }
        .tier-blurb { font-size: 0.92rem; min-height: 2.8em; }
        .tier.featured .tier-blurb { color: rgba(246,243,234,0.78); }
        .tier-price { display: flex; align-items: baseline; gap: 0.4rem; margin-top: 1rem; }
        .tier-price .amt { font-family: var(--serif); font-size: 3rem; font-weight: 600; letter-spacing: -0.03em; }
        .tier-price .per { color: var(--ink-faint); font-size: 0.9rem; }
        .tier.featured .per { color: rgba(246,243,234,0.7); }
        .tier-feats { display: flex; flex-direction: column; gap: 0.7rem; }
        .tier-feats li { padding-left: 1.7rem; position: relative; font-size: 0.92rem; color: var(--ink-soft); }
        .tier.featured .tier-feats li { color: rgba(246,243,234,0.85); }
        .tier-feats li::before { content: '✓'; position: absolute; left: 0; width: 1.2rem; height: 1.2rem; border-radius: 50%; background: var(--lime); color: var(--forest); display: grid; place-items: center; font-size: 0.66rem; font-weight: 700; }

        .enterprise { display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; padding: 1.8rem 2rem; flex-wrap: wrap; }
        @media (max-width: 880px) { .tier-grid { grid-template-columns: 1fr; } .tier.featured { transform: none; } }
      `}</style>
    </>
  )
}
