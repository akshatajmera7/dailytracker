interface CircularTimerProps {
  duration: number
  remaining: number
  size?: number
  strokeWidth?: number
  color?: string
  bgColor?: string
  label?: string
  sublabel?: string
}

export default function CircularTimer({
  duration,
  remaining,
  size = 180,
  strokeWidth = 10,
  color = '#8B5CF6',
  bgColor = '#E2E8F0',
  label,
  sublabel,
}: CircularTimerProps) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const progress = duration > 0 ? remaining / duration : 0
  const offset = circumference * (1 - progress)

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={bgColor} strokeWidth={strokeWidth} />
        <circle
          cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={strokeWidth}
          strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.3s ease' }}
        />
      </svg>
      {/* Hard shadow ring */}
      <div
        className="absolute rounded-full border-2 border-[var(--color-foreground)]"
        style={{ width: size - 4, height: size - 4, boxShadow: '4px 4px 0px 0px var(--color-foreground)' }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl sm:text-4xl font-extrabold text-[var(--color-foreground)] tabular-nums" style={{ fontFamily: 'var(--font-heading)' }}>
          {Math.floor(remaining / 60) > 0 && `${Math.floor(remaining / 60)}:`}
          {String(Math.floor(remaining % 60)).padStart(2, '0')}
        </span>
        {label && <span className="text-xs font-semibold text-[var(--color-muted-fg)] mt-1 uppercase tracking-wider">{label}</span>}
        {sublabel && <span className="text-xs font-bold text-[var(--color-accent)]">{sublabel}</span>}
      </div>
    </div>
  )
}
