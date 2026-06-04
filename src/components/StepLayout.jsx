import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import PulseLine from './PulseLine.jsx'

const STEPS = [
  { n: 1, label: 'Account', path: '/signup' },
  { n: 2, label: 'Your info', path: '/signup/your-info' },
  { n: 3, label: 'Business', path: '/signup/business' },
  { n: 4, label: 'Plan & payment', path: '/signup/plan' },
]

export default function StepLayout({ step, title, subtitle, children, aside }) {
  const pct = (step / (STEPS.length + 1)) * 100
  return (
    <div className="step-shell">
      <aside className="step-aside">
        <div className="step-aside-top">
          <Link to="/"><Logo light /></Link>
          <ol className="step-list">
            {STEPS.map((s) => {
              const state = s.n < step ? 'done' : s.n === step ? 'active' : 'todo'
              return (
                <li key={s.n} className={`step-item ${state}`}>
                  <span className="step-bullet">{state === 'done' ? '✓' : s.n}</span>
                  <span className="step-label">{s.label}</span>
                </li>
              )
            })}
          </ol>
        </div>
        <figure className="step-quote">
          <PulseLine color="var(--lime)" height={44} stroke={2.2} />
          <blockquote>"We cut no-shows by a third in the first month. PulsePro just keeps the cadence so we don't have to."</blockquote>
          <figcaption>— Priya N., founder, Northlight Studio</figcaption>
        </figure>
      </aside>

      <main className="step-main">
        <div className="step-progress"><span style={{ width: `${pct}%` }} /></div>
        <div className="step-body">
          <div className="step-head">
            <span className="eyebrow">Step {step} of {STEPS.length}</span>
            <h1 className="step-title">{title}</h1>
            {subtitle && <p className="lede" style={{ marginTop: '0.6rem' }}>{subtitle}</p>}
          </div>
          <div className={aside ? 'step-cols' : ''}>
            <div className="step-form">{children}</div>
            {aside && <div className="step-summary">{aside}</div>}
          </div>
        </div>
      </main>

      <style>{`
        .step-shell { display: grid; grid-template-columns: 380px 1fr; min-height: 100vh; }
        .step-aside { background: var(--forest); color: var(--paper); padding: 2.2rem 2.2rem 2.4rem;
          display: flex; flex-direction: column; justify-content: space-between; position: sticky; top: 0; height: 100vh; }
        .step-list { margin-top: 3.5rem; display: flex; flex-direction: column; gap: 0.4rem; }
        .step-item { display: flex; align-items: center; gap: 0.9rem; padding: 0.75rem 0.9rem; border-radius: 12px; transition: background .2s; }
        .step-item.active { background: rgba(200,240,74,0.12); }
        .step-bullet { width: 28px; height: 28px; flex: none; border-radius: 50%; display: grid; place-items: center;
          font-family: var(--mono); font-size: 0.82rem; border: 1.5px solid rgba(246,243,234,0.3); color: rgba(246,243,234,0.7); }
        .step-item.active .step-bullet { background: var(--lime); color: var(--forest); border-color: var(--lime); font-weight: 600; }
        .step-item.done .step-bullet { background: rgba(200,240,74,0.2); color: var(--lime); border-color: transparent; }
        .step-label { font-size: 0.96rem; font-weight: 500; color: rgba(246,243,234,0.66); }
        .step-item.active .step-label { color: var(--paper); font-weight: 600; }
        .step-item.done .step-label { color: rgba(246,243,234,0.85); }
        .step-quote blockquote { font-family: var(--serif); font-size: 1.08rem; line-height: 1.35; color: var(--paper); margin: 0.9rem 0 0.7rem; }
        .step-quote figcaption { font-size: 0.85rem; color: rgba(246,243,234,0.6); }

        .step-main { position: relative; background: var(--paper); }
        .step-progress { position: sticky; top: 0; height: 4px; background: var(--line); z-index: 5; }
        .step-progress span { display: block; height: 100%; background: var(--lime-deep); transition: width .4s cubic-bezier(.2,.7,.2,1); }
        .step-body { width: min(100% - 3rem, 720px); margin-inline: auto; padding: clamp(2.5rem, 5vw, 4.5rem) 0 4rem; }
        .step-head { margin-bottom: 2rem; }
        .step-title { font-size: clamp(2rem, 3.6vw, 2.9rem); margin-top: 0.5rem; }
        .step-cols { display: grid; grid-template-columns: 1fr 300px; gap: 2.5rem; align-items: start; }
        .step-summary { position: sticky; top: 2rem; }

        @media (max-width: 980px) { .step-cols { grid-template-columns: 1fr; } }
        @media (max-width: 820px) {
          .step-shell { grid-template-columns: 1fr; }
          .step-aside { position: static; height: auto; flex-direction: row; align-items: center; justify-content: space-between; padding: 1.2rem 1.5rem; gap: 1rem; }
          .step-list { margin-top: 0; flex-direction: row; flex-wrap: wrap; gap: 0.2rem; }
          .step-item { padding: 0.4rem 0.5rem; }
          .step-label { display: none; }
          .step-quote { display: none; }
        }
      `}</style>
    </div>
  )
}

export { STEPS }
