export default function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 45% at 82% -8%, rgba(138,168,255,0.10), transparent 70%), radial-gradient(ellipse 50% 45% at -8% 96%, rgba(167,139,250,0.07), transparent 72%)',
        }}
      />
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="noise absolute inset-0" />
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-ink/70" />
    </div>
  )
}
