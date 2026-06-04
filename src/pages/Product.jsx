import { Link, useNavigate } from 'react-router-dom'
import SiteNav from '../components/SiteNav.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import PulseLine from '../components/PulseLine.jsx'

const CAPS = [
  { t: 'Cadence builder', d: 'Drag steps into a timeline — delays, conditions, branches. Reuse it across every client.' },
  { t: 'Two-way reminders', d: 'Email and SMS that thread into one conversation and pause the moment a client replies.' },
  { t: 'Auto-stop logic', d: 'No double-texting. The instant a task is done, the rest of the sequence stands down.' },
  { t: 'Branded caller ID', d: 'Your business name and number show on outbound calls and texts, not a random shortcode.' },
  { t: 'Client timeline', d: 'Every touch, reply, and due date per client — a single source of truth your whole team trusts.' },
  { t: 'Calendar + CRM sync', d: 'Connect Google, Outlook, or your CRM and PulsePro slots new clients in automatically.' },
]

export default function Product() {
  const nav = useNavigate()
  return (
    <>
      <SiteNav />

      <section className="prod-hero">
        <div className="wrap">
          <span className="chip rise d1"><span className="dot" /> Product · Branded Cadence</span>
          <h1 className="display rise d2" style={{ maxWidth: '15ch' }}>
            The follow-up engine that <span className="serif-italic">sounds like you.</span>
          </h1>
          <p className="lede rise d3" style={{ maxWidth: '52ch' }}>
            Branded Cadence turns your recurring client work into automated sequences —
            on your number, in your voice — so every reminder feels personal and nothing slips.
          </p>
          <div className="row rise d4" style={{ marginTop: '1.8rem' }}>
            <button className="btn btn-primary btn-lg" onClick={() => nav('/signup')}>Start free</button>
            <Link to="/pricing" className="btn btn-ghost btn-lg">See pricing</Link>
          </div>
          <div className="prod-hero-art rise d5"><PulseLine height={90} stroke={3} /></div>
        </div>
      </section>

      <section className="section prod-split">
        <div className="wrap split-grid">
          <div className="split-visual card">
            <span className="eyebrow">Before / after</span>
            <div className="ba">
              <div className="ba-col bad">
                <h4>Without PulsePro</h4>
                <ul>
                  <li>Sticky notes &amp; calendar pings</li>
                  <li>Reminders sent from a random number</li>
                  <li>Double-texting clients who already replied</li>
                  <li>"Did anyone follow up with Cedar?"</li>
                </ul>
              </div>
              <div className="ba-col good">
                <h4>With PulsePro</h4>
                <ul>
                  <li>One cadence, runs on schedule</li>
                  <li>Every message branded as you</li>
                  <li>Auto-stops the second they respond</li>
                  <li>One timeline the whole team trusts</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="split-copy">
            <span className="eyebrow">Why it works</span>
            <h2 className="sec-title">Personal at the<br />scale of automated.</h2>
            <p className="muted" style={{ marginTop: '1rem' }}>
              Generic reminders get ignored. PulsePro sends from your brand, adapts to each
              client's replies, and knows when to stop — so your outreach reads like a person
              who actually remembered, not a system blasting a list.
            </p>
            <ul className="check-list">
              <li>Reply detection across email &amp; SMS</li>
              <li>Quiet hours and timezone-aware delivery</li>
              <li>Per-client overrides without breaking the template</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head center" style={{ marginInline: 'auto', maxWidth: '40ch' }}>
            <span className="eyebrow">Everything in Branded Cadence</span>
            <h2 className="sec-title">Built for the work<br />that keeps repeating.</h2>
          </div>
          <div className="cap-grid">
            {CAPS.map((c) => (
              <article key={c.t} className="cap card">
                <div className="cap-mark"><PulseLine height={22} stroke={2} animate={false} /></div>
                <h3>{c.t}</h3>
                <p className="muted">{c.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="wrap cta-inner">
          <h2 className="cta-title">Put your follow-up on autopilot.</h2>
          <button className="btn btn-lime btn-lg" onClick={() => nav('/signup')} style={{ marginTop: '1.4rem' }}>Start free — no card needed</button>
        </div>
      </section>

      <SiteFooter />

      <style>{`
        .prod-hero { padding: clamp(3rem,6vw,5rem) 0 1rem; }
        .prod-hero-art { margin-top: 2.5rem; opacity: 0.9; }
        .split-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: center; }
        .split-visual { padding: 1.8rem; }
        .ba { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1rem; }
        .ba-col { padding: 1.2rem; border-radius: 14px; }
        .ba-col h4 { font-family: var(--sans); font-size: 0.82rem; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 0.9rem; }
        .ba-col ul { display: flex; flex-direction: column; gap: 0.7rem; font-size: 0.9rem; }
        .ba-col li { padding-left: 1.3rem; position: relative; color: var(--ink-soft); }
        .ba-col.bad { background: var(--paper-2); }
        .ba-col.bad li::before { content: '✕'; position: absolute; left: 0; color: var(--coral); }
        .ba-col.good { background: var(--forest); color: var(--paper); }
        .ba-col.good h4 { color: var(--lime); }
        .ba-col.good li { color: rgba(246,243,234,0.85); }
        .ba-col.good li::before { content: '✓'; position: absolute; left: 0; color: var(--lime); }
        .check-list { margin-top: 1.6rem; display: flex; flex-direction: column; gap: 0.7rem; }
        .check-list li { padding-left: 1.8rem; position: relative; color: var(--ink-soft); }
        .check-list li::before { content: '✓'; position: absolute; left: 0; width: 1.2rem; height: 1.2rem; background: var(--lime); color: var(--forest); border-radius: 50%; display: grid; place-items: center; font-size: 0.7rem; font-weight: 700; }
        .cap-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.2rem; }
        .cap { padding: 1.6rem; transition: transform .25s, box-shadow .25s; }
        .cap:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
        .cap-mark { width: 48px; opacity: 0.8; margin-bottom: 0.8rem; }
        .cap h3 { font-size: 1.25rem; margin-bottom: 0.5rem; }
        @media (max-width: 880px) { .split-grid { grid-template-columns: 1fr; } .cap-grid { grid-template-columns: 1fr; } }
      `}</style>
    </>
  )
}
