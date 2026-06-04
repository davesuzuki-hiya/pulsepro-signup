import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'

export default function SiteFooter() {
  const cols = [
    { h: 'Product', links: ['Branded Workflows', 'Smart Reminders', 'Client Tasks', 'Integrations', 'Changelog'] },
    { h: 'Company', links: ['About', 'Customers', 'Careers', 'Press', 'Contact'] },
    { h: 'Resources', links: ['Help Center', 'Blog', 'API Docs', 'Status', 'Security'] },
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo light />
            <p className="footer-tag">Keep every client workflow on rhythm.</p>
            <span className="chip" style={{ background: 'transparent', color: 'rgba(246,243,234,0.7)', borderColor: 'rgba(246,243,234,0.2)' }}>
              <span className="dot" /> All systems operational
            </span>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <h4 className="footer-h">{c.h}</h4>
              <ul className="footer-links">
                {c.links.map((l) => <li key={l}><a href="#">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© 2026 PulsePro, Inc. · A fictional product for a Growth PM exercise.</span>
          <div className="row" style={{ gap: '1.4rem' }}>
            <Link to="/pricing">Pricing</Link>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
      <style>{`
        .site-footer { background: var(--forest); color: rgba(246,243,234,0.78); padding: 4.5rem 0 2.5rem; margin-top: 0; }
        .footer-grid { display: grid; grid-template-columns: 1.6fr 1fr 1fr 1fr; gap: 2.5rem; padding-bottom: 3rem; border-bottom: 1px solid rgba(246,243,234,0.14); }
        .footer-tag { font-family: var(--serif); font-size: 1.15rem; color: var(--paper); margin: 1rem 0 1.4rem; max-width: 22ch; line-height: 1.3; }
        .footer-h { font-family: var(--sans); font-size: 0.78rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--lime); margin-bottom: 1rem; }
        .footer-links li { margin-bottom: 0.6rem; }
        .footer-links a { font-size: 0.92rem; color: rgba(246,243,234,0.72); transition: color .15s; }
        .footer-links a:hover { color: var(--paper); }
        .footer-bottom { display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; padding-top: 1.8rem; font-size: 0.85rem; color: rgba(246,243,234,0.6); }
        @media (max-width: 760px) { .footer-grid { grid-template-columns: 1fr 1fr; } }
      `}</style>
    </footer>
  )
}
