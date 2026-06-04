// Animated ECG/heartbeat line — the brand's signature "pulse" motif.
export default function PulseLine({ color = 'var(--lime)', height = 60, stroke = 2.4, animate = true }) {
  return (
    <div style={{ width: '100%', height, overflow: 'hidden' }} aria-hidden>
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
        <path
          d="M0 60 H200 l30 -40 l40 80 l34 -64 l24 28 H560 l30 -50 l40 92 l34 -70 l24 28 H960 l30 -40 l40 80 l34 -64 l24 28 H1200"
          fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
          style={animate ? { strokeDasharray: 2600, strokeDashoffset: 2600, animation: 'draw 3.2s ease forwards' } : undefined}
        />
      </svg>
      <style>{`@keyframes draw { to { stroke-dashoffset: 0; } }`}</style>
    </div>
  )
}
