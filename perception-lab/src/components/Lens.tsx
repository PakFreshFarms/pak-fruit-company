/** The hero's signature: a soft lens / pupil that slowly adjusts. CSS + SVG only. */
export default function Lens({ className = '', minimal = false }: { className?: string; minimal?: boolean }) {
  const ticks = Array.from({ length: 72 })
  return (
    <div className={`pointer-events-none relative aspect-square ${className}`} aria-hidden="true">
      {/* warm haze */}
      <div className="lens-drift absolute inset-[-12%]">
        <div
          className="lens-blob absolute inset-[8%] opacity-80 blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 35% 35%, rgba(201,139,107,0.55), transparent 55%), radial-gradient(circle at 65% 65%, rgba(91,95,151,0.55), transparent 60%)',
          }}
        />
      </div>

      {/* morphing lens body */}
      <div
        className="lens-blob absolute inset-[14%]"
        style={{
          background:
            'radial-gradient(circle at 42% 38%, #F6F3EE 0%, rgba(239,234,226,0.9) 28%, rgba(91,95,151,0.28) 62%, rgba(91,95,151,0.5) 100%)',
          boxShadow: 'inset 0 0 60px rgba(28,27,34,0.08), 0 40px 120px -40px rgba(70,74,126,0.45)',
        }}
      />

      {/* aperture rings */}
      <svg viewBox="0 0 400 400" className="lens-rings absolute inset-0 h-full w-full">
        <circle cx="200" cy="200" r="188" fill="none" stroke="#1C1B22" strokeOpacity="0.12" />
        <circle cx="200" cy="200" r="160" fill="none" stroke="#1C1B22" strokeOpacity="0.08" strokeDasharray="2 6" />
        {ticks.map((_, i) => (
          <line
            key={i}
            x1="200"
            y1={i % 6 === 0 ? 4 : 10}
            x2="200"
            y2="16"
            stroke="#1C1B22"
            strokeOpacity={i % 6 === 0 ? 0.35 : 0.15}
            transform={`rotate(${i * 5} 200 200)`}
          />
        ))}
        <circle cx="200" cy="12" r="3" fill="#C98B6B" />
      </svg>

      {/* iris + pupil */}
      {!minimal && (
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id="iris" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1C1B22" />
            <stop offset="55%" stopColor="#2B2C4A" />
            <stop offset="80%" stopColor="#5B5F97" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#5B5F97" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g className="lens-iris">
          <circle cx="200" cy="200" r="74" fill="url(#iris)" />
          <circle cx="200" cy="200" r="98" fill="none" stroke="#5B5F97" strokeOpacity="0.35" />
        </g>
        <circle cx="222" cy="178" r="11" fill="#F6F3EE" fillOpacity="0.85" />
        <circle cx="236" cy="196" r="4" fill="#C98B6B" />
      </svg>
      )}
    </div>
  )
}
