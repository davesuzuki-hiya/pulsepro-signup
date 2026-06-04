import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Logo from './Logo.jsx'

export default function SiteNav() {
  const [open, setOpen] = useState(false)
  const nav = useNavigate()
  return (
    <header className="site-nav">
      <div className="wrap nav-inner">
        <Link to="/" aria-label="PulsePro home"><Logo /></Link>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          <NavLink to="/product" onClick={() => setOpen(false)}>Product</NavLink>
          <NavLink to="/pricing" onClick={() => setOpen(false)}>Pricing</NavLink>
          <a href="/#how" onClick={() => setOpen(false)}>How it works</a>
          <a href="/#customers" onClick={() => setOpen(false)}>Customers</a>
        </nav>

        <div className="nav-cta">
          <a href="#" className="nav-signin">Sign in</a>
          <button className="btn btn-lime" onClick={() => nav('/signup')}>Start free</button>
          <button className="nav-burger" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
            <span /><span /><span />
          </button>
        </div>
      </div>

      <style>{`
        .site-nav { position: sticky; top: 0; z-index: 50;
          background: rgba(246,243,234,0.82); backdrop-filter: blur(14px);
          border-bottom: 1px solid var(--line); }
        .nav-inner { display: flex; align-items: center; justify-content: space-between; height: 72px; }
        .nav-links { display: flex; gap: 1.8rem; }
        .nav-links a { font-size: 0.95rem; font-weight: 500; color: var(--ink-soft); transition: color .15s; }
        .nav-links a:hover, .nav-links a.active { color: var(--ink); }
        .nav-cta { display: flex; align-items: center; gap: 1rem; }
        .nav-signin { font-size: 0.95rem; font-weight: 600; }
        .nav-burger { display: none; flex-direction: column; gap: 4px; background: none; border: none; padding: 6px; }
        .nav-burger span { width: 22px; height: 2px; background: var(--ink); border-radius: 2px; }
        @media (max-width: 860px) {
          .nav-links { position: absolute; top: 72px; left: 0; right: 0; flex-direction: column;
            background: var(--paper); border-bottom: 1px solid var(--line); padding: 1rem 1.5rem 1.5rem;
            gap: 1rem; transform: translateY(-120%); opacity: 0; pointer-events: none; transition: .25s; }
          .nav-links.open { transform: translateY(0); opacity: 1; pointer-events: auto; }
          .nav-signin { display: none; }
          .nav-burger { display: flex; }
        }
      `}</style>
    </header>
  )
}
