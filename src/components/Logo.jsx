export default function Logo({ size = 26, light = false }) {
  const ink = light ? '#f6f3ea' : '#16201a'
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden>
        <rect x="1.5" y="1.5" width="29" height="29" rx="9" fill="#0d2e22" />
        <path d="M5 17h4l2.2-6 3.4 11 2.6-8 1.8 3h7.5" stroke="#c8f04a" strokeWidth="2.1"
          strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span style={{ fontFamily: 'var(--serif)', fontWeight: 600, fontSize: size * 0.78, letterSpacing: '-0.03em', color: ink }}>
        Pulse<span style={{ fontStyle: 'italic', fontWeight: 400 }}>Pro</span>
      </span>
    </span>
  )
}
