import { Link } from 'react-router-dom'
import Logo from '../../components/Logo.jsx'
import PulseLine from '../../components/PulseLine.jsx'
import { useSignup, PLANS } from '../../context/SignupContext.jsx'

export default function Welcome() {
  const { data, reset } = useSignup()
  const plan = PLANS[data.plan] || PLANS.better
  const firstName = (data.fullName || '').trim().split(' ')[0] || 'there'

  return (
    <div className="welcome">
      <div className="welcome-nav"><Link to="/"><Logo light /></Link></div>

      <div className="welcome-body">
        <div className="welcome-card rise d1">
          <div className="welcome-check">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
              <path d="M4 12.5l5 5L20 6.5" stroke="#0d2e22" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="eyebrow">You're all set</span>
          <h1 className="welcome-title">Welcome aboard, {firstName}.</h1>
          <p className="lede" style={{ marginInline: 'auto' }}>
            We're provisioning <strong>{data.businessName || 'your workspace'}</strong> on the <strong>{plan.name}</strong> plan right now.
            We'll email <strong>{data.email || 'you'}</strong> the moment it's ready — usually within a few hours.
          </p>

          <div className="welcome-pulse"><PulseLine height={56} stroke={2.6} /></div>

          <div className="welcome-status">
            <div className="ws-row done"><span /> Account created</div>
            <div className="ws-row done"><span /> Plan confirmed · trial active</div>
            <div className="ws-row active"><span /> Building your workspace…</div>
            <div className="ws-row"><span /> Cadence templates loaded</div>
          </div>

          <div className="welcome-next">
            <h3>While you wait</h3>
            <ul>
              <li>📨 Check <strong>{data.email || 'your inbox'}</strong> for your confirmation link.</li>
              <li>📇 Prep a client list (CSV or a calendar to connect).</li>
              <li>🎯 Skim a cadence template so you're ready on day one.</li>
            </ul>
          </div>

          <div className="row" style={{ justifyContent: 'center', marginTop: '1.6rem' }}>
            <a className="btn btn-lime btn-lg" href="#">Open my inbox</a>
            <Link className="btn btn-ghost btn-lg" to="/" onClick={reset}>Back to home</Link>
          </div>
          <p className="faint center" style={{ marginTop: '1rem', fontSize: '0.8rem' }}>
            Workspace: <span style={{ fontFamily: 'var(--mono)' }}>pulsepro.app/{data.workspace || 'your-business'}</span>
          </p>
        </div>
      </div>

      <style>{`
        .welcome { min-height: 100vh; background: var(--forest); color: var(--paper); position: relative; overflow: hidden; }
        .welcome::after { content: ''; position: absolute; top: -20%; left: 50%; transform: translateX(-50%); width: 700px; height: 700px; background: radial-gradient(circle, rgba(200,240,74,0.18), transparent 65%); }
        .welcome-nav { padding: 1.6rem 2rem; position: relative; z-index: 2; }
        .welcome-body { display: grid; place-items: center; padding: 1rem 1.5rem 4rem; position: relative; z-index: 2; }
        .welcome-card { background: var(--card); color: var(--ink); border-radius: 26px; padding: clamp(2rem, 4vw, 3.2rem); max-width: 620px; text-align: center; box-shadow: var(--shadow-lg); }
        .welcome-check { width: 64px; height: 64px; border-radius: 50%; background: var(--lime); display: grid; place-items: center; margin: 0 auto 1.4rem; box-shadow: 0 0 0 8px rgba(200,240,74,0.25); }
        .welcome-title { font-size: clamp(2rem, 4.5vw, 2.9rem); margin: 0.4rem 0 0.9rem; }
        .welcome-pulse { margin: 1.6rem 0 0.5rem; }
        .welcome-status { text-align: left; max-width: 340px; margin: 1.2rem auto 0; display: flex; flex-direction: column; gap: 0.6rem; }
        .ws-row { display: flex; align-items: center; gap: 0.7rem; font-size: 0.92rem; color: var(--ink-faint); }
        .ws-row span { width: 18px; height: 18px; border-radius: 50%; border: 2px solid var(--line-strong); flex: none; }
        .ws-row.done { color: var(--ink); }
        .ws-row.done span { background: var(--lime-deep); border-color: var(--lime-deep); position: relative; }
        .ws-row.done span::after { content: '✓'; position: absolute; inset: 0; display: grid; place-items: center; font-size: 0.6rem; color: var(--forest); font-weight: 700; }
        .ws-row.active { color: var(--ink); }
        .ws-row.active span { border-color: var(--forest); border-top-color: transparent; animation: spin 0.9s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }

        .welcome-next { text-align: left; background: var(--paper-2); border-radius: var(--radius-lg); padding: 1.4rem 1.6rem; margin-top: 1.8rem; }
        .welcome-next h3 { font-size: 1.05rem; margin-bottom: 0.8rem; }
        .welcome-next ul { display: flex; flex-direction: column; gap: 0.6rem; }
        .welcome-next li { font-size: 0.92rem; color: var(--ink-soft); }
      `}</style>
    </div>
  )
}
