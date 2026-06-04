import { Link, useNavigate } from 'react-router-dom'
import SiteNav from '../components/SiteNav.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import PulseLine from '../components/PulseLine.jsx'

const FEATURES = [
  { k: '01', t: 'Recurring workflows', d: 'Build a cadence once. PulsePro runs it on schedule — onboarding, renewals, check-ins — without a single reminder from you.' },
  { k: '02', t: 'Smart reminders', d: 'Nudges that go out at the right moment over email and SMS, then quietly stop the instant a client responds.' },
  { k: '03', t: 'Client task tracking', d: 'Every commitment, due date, and follow-up in one timeline. See what is on rhythm and what is about to slip.' },
  { k: '04', t: 'Branded touchpoints', d: 'Your name, your logo, your number on every message. Clients always know it is you reaching out.' },
]

const STATS = [
  { n: '32%', l: 'fewer no-shows in month one' },
  { n: '6.4h', l: 'saved per week, per seat' },
  { n: '14k+', l: 'small businesses on rhythm' },
]

const LOGOS = ['Northlight', 'Cedar & Co', 'Brightpath', 'Maple Health', 'Studio Verde', 'Anchor CPA']

export default function Home() {
  const nav = useNavigate()
  return (
    <>
      <SiteNav />

      {/* HERO */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="chip rise d1"><span className="dot" /> New · Cadence automations</span>
            <h1 className="display rise d2">
              Keep every client<br />workflow <span className="serif-italic">on rhythm.</span>
            </h1>
            <p className="lede rise d3">
              PulsePro is the self-serve workspace for small businesses and independent
              professionals. Automate recurring workflows, send reminders that actually land,
              and never let a client task slip again.
            </p>
            <div className="row rise d4" style={{ marginTop: '2rem' }}>
              <button className="btn btn-primary btn-lg" onClick={() => nav('/signup')}>Start free — no card needed</button>
              <Link to="/product" className="btn btn-ghost btn-lg">See how it works →</Link>
            </div>
            <p className="faint rise d5" style={{ marginTop: '1rem', fontSize: '0.85rem' }}>
              14-day Studio trial · Setup in under 10 minutes · Cancel anytime
            </p>
          </div>

          <div className="hero-card card rise d4">
            <div className="hero-card-head">
              <span className="eyebrow">Today · on rhythm</span>
              <span className="chip" style={{ fontSize: '0.66rem' }}><span className="dot" /> Live</span>
            </div>
            <ul className="cadence">
              {[
                { t: 'Renewal nudge → Cedar & Co', s: 'Sent · opened 2m ago', tone: 'done' },
                { t: 'Onboarding step 3 → M. Okafor', s: 'Scheduled · 9:00 AM', tone: 'now' },
                { t: 'Quarterly check-in → 12 clients', s: 'Auto-sends Friday', tone: 'todo' },
                { t: 'Invoice follow-up → Brightpath', s: 'Paused — client replied', tone: 'paused' },
              ].map((r) => (
                <li key={r.t} className={`cadence-row ${r.tone}`}>
                  <span className="cadence-mark" />
                  <div>
                    <strong>{r.t}</strong>
                    <span>{r.s}</span>
                  </div>
                </li>
              ))}
            </ul>
            <PulseLine height={40} stroke={2} />
          </div>
        </div>
      </section>

      {/* LOGO MARQUEE */}
      <section className="logos" id="customers">
        <div className="wrap">
          <p className="eyebrow center" style={{ marginBottom: '1.4rem' }}>Trusted by teams who live and die by follow-up</p>
          <div className="logo-row">
            {LOGOS.map((l) => <span key={l} className="logo-name">{l}</span>)}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section" id="how">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">What PulsePro does</span>
            <h2 className="sec-title">One workspace for the work<br />that keeps repeating.</h2>
          </div>
          <div className="feature-grid">
            {FEATURES.map((f, i) => (
              <article key={f.k} className={`feature card rise d${i + 1}`}>
                <span className="feature-k">{f.k}</span>
                <h3>{f.t}</h3>
                <p className="muted">{f.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STATS BAND */}
      <section className="stats-band">
        <div className="wrap stats-inner">
          {STATS.map((s) => (
            <div key={s.l} className="stat">
              <span className="stat-n">{s.n}</span>
              <span className="stat-l">{s.l}</span>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section">
        <div className="wrap how-grid">
          <div className="how-copy">
            <span className="eyebrow">From signup to on rhythm in minutes</span>
            <h2 className="sec-title">Three steps. Then it<br />runs itself.</h2>
            <ol className="how-steps">
              <li><strong>Map your cadence.</strong> Pick a template or describe your workflow — onboarding, renewals, recurring check-ins.</li>
              <li><strong>Add your clients.</strong> Import a list or connect your calendar and CRM. PulsePro slots everyone in automatically.</li>
              <li><strong>Let it pulse.</strong> Reminders go out, tasks get tracked, and you only step in when something actually needs you.</li>
            </ol>
            <button className="btn btn-lime btn-lg" onClick={() => nav('/signup')}>Build your first cadence</button>
          </div>
          <div className="how-visual card">
            <div className="how-visual-inner">
              <span className="eyebrow">This week's rhythm</span>
              <div className="bars">
                {[40, 72, 55, 88, 64, 30, 48].map((h, i) => (
                  <span key={i} style={{ height: `${h}%`, animationDelay: `${i * 0.07}s` }} />
                ))}
              </div>
              <div className="row" style={{ justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--ink-faint)', fontFamily: 'var(--mono)' }}>
                <span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="wrap cta-inner">
          <PulseLine color="var(--lime)" height={50} stroke={2.4} />
          <h2 className="cta-title">Your clients won't wait.<br />Neither should your follow-up.</h2>
          <p className="lede" style={{ color: 'rgba(246,243,234,0.78)', marginInline: 'auto' }}>
            Start free today. Get your workspace on rhythm before your next renewal cycle.
          </p>
          <div className="row" style={{ justifyContent: 'center', marginTop: '1.6rem' }}>
            <button className="btn btn-lime btn-lg" onClick={() => nav('/signup')}>Start free</button>
            <Link to="/pricing" className="btn btn-ghost btn-lg" style={{ color: 'var(--paper)', borderColor: 'rgba(246,243,234,0.3)' }}>Compare plans</Link>
          </div>
        </div>
      </section>

      <SiteFooter />

      <style>{`
        .hero { padding: clamp(3rem, 7vw, 6rem) 0 clamp(3rem, 6vw, 5rem); position: relative; overflow: hidden; }
        .hero::after { content: ''; position: absolute; top: -10%; right: -8%; width: 520px; height: 520px;
          background: radial-gradient(circle, rgba(200,240,74,0.35), transparent 70%); filter: blur(20px); z-index: 0; }
        .hero-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 3rem; align-items: center; position: relative; z-index: 1; }
        .hero-copy .lede { margin-top: 1.4rem; }
        .hero-card { padding: 1.5rem; }
        .hero-card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.1rem; }
        .cadence { display: flex; flex-direction: column; gap: 0.55rem; margin-bottom: 1rem; }
        .cadence-row { display: flex; gap: 0.85rem; align-items: flex-start; padding: 0.8rem 0.9rem; border-radius: 12px; background: var(--paper); border: 1px solid var(--line); }
        .cadence-row strong { display: block; font-family: var(--sans); font-size: 0.92rem; font-weight: 600; }
        .cadence-row span { font-size: 0.8rem; color: var(--ink-faint); }
        .cadence-mark { width: 10px; height: 10px; border-radius: 50%; margin-top: 5px; flex: none; background: var(--line-strong); }
        .cadence-row.done .cadence-mark { background: var(--lime-deep); }
        .cadence-row.now .cadence-mark { background: var(--forest); box-shadow: 0 0 0 4px rgba(13,46,34,0.12); }
        .cadence-row.paused { opacity: 0.62; }
        .cadence-row.paused .cadence-mark { background: var(--coral); }

        .logos { padding: 2.5rem 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
        .logo-row { display: flex; flex-wrap: wrap; justify-content: center; gap: 2.6rem; }
        .logo-name { font-family: var(--serif); font-size: 1.35rem; font-weight: 600; color: var(--ink-faint); letter-spacing: -0.02em; transition: color .2s; }
        .logo-name:hover { color: var(--ink); }

        .sec-head { margin-bottom: 2.8rem; }
        .sec-title { font-size: clamp(1.9rem, 4vw, 3rem); margin-top: 0.6rem; }
        .feature-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.2rem; }
        .feature { padding: 1.8rem; transition: transform .25s, box-shadow .25s; }
        .feature:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
        .feature-k { font-family: var(--mono); font-size: 0.8rem; color: var(--lime-deep); }
        .feature h3 { font-size: 1.4rem; margin: 0.8rem 0 0.6rem; }

        .stats-band { background: var(--forest); color: var(--paper); padding: 3rem 0; }
        .stats-inner { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; }
        .stat { text-align: center; }
        .stat-n { display: block; font-family: var(--serif); font-size: clamp(2.4rem, 5vw, 3.6rem); font-weight: 600; color: var(--lime); letter-spacing: -0.03em; }
        .stat-l { color: rgba(246,243,234,0.78); font-size: 0.98rem; }

        .how-grid { display: grid; grid-template-columns: 1fr 0.85fr; gap: 3rem; align-items: center; }
        .how-steps { margin: 1.8rem 0 2rem; display: flex; flex-direction: column; gap: 1.1rem; counter-reset: s; }
        .how-steps li { position: relative; padding-left: 2.6rem; color: var(--ink-soft); }
        .how-steps li::before { counter-increment: s; content: counter(s); position: absolute; left: 0; top: -2px;
          width: 1.8rem; height: 1.8rem; border-radius: 50%; background: var(--lime); color: var(--forest);
          display: grid; place-items: center; font-family: var(--mono); font-size: 0.82rem; font-weight: 600; }
        .how-steps strong { color: var(--ink); }
        .how-visual { padding: 2rem; background: var(--forest-2); }
        .how-visual-inner .eyebrow { color: rgba(246,243,234,0.6); }
        .bars { display: flex; align-items: flex-end; gap: 0.7rem; height: 200px; margin: 1.4rem 0 0.8rem; }
        .bars span { flex: 1; background: linear-gradient(var(--lime), var(--lime-deep)); border-radius: 6px 6px 2px 2px; transform-origin: bottom; animation: grow .8s cubic-bezier(.2,.7,.2,1) both; }
        @keyframes grow { from { transform: scaleY(0); } to { transform: scaleY(1); } }

        .cta { background: var(--ink); color: var(--paper); padding: clamp(3.5rem, 7vw, 6rem) 0; }
        .cta-inner { text-align: center; max-width: 760px; margin-inline: auto; }
        .cta-title { font-size: clamp(2rem, 4.4vw, 3.3rem); margin: 1.5rem 0 1rem; }

        @media (max-width: 880px) {
          .hero-grid, .how-grid { grid-template-columns: 1fr; }
          .feature-grid, .stats-inner { grid-template-columns: 1fr; }
          .hero-card { order: -1; }
        }
      `}</style>
    </>
  )
}
