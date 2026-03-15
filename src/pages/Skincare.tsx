import { motion } from 'framer-motion'
import { useLocalStorage, getTodayKey } from '../hooks/useLocalStorage'
import { getApplicableMorningSteps, nightRoutine, serumSchedule } from '../data/skincareRoutine'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } }
const item = { hidden: { opacity: 0, y: 20, scale: 0.95 }, show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', damping: 15 } } }

export default function Skincare() {
  const todayKey = getTodayKey()
  const dayName = new Date().toLocaleDateString('en-US', { weekday: 'long' })
  const morningSteps = getApplicableMorningSteps()

  const [morningChecks, setMorningChecks] = useLocalStorage<Record<string, boolean>>(`skincare-morning-${todayKey}`, {})
  const [nightChecks, setNightChecks] = useLocalStorage<Record<string, boolean>>(`skincare-night-${todayKey}`, {})

  const toggleMorning = (id: string) => setMorningChecks(prev => ({ ...prev, [id]: !prev[id] }))
  const toggleNight = (id: string) => setNightChecks(prev => ({ ...prev, [id]: !prev[id] }))

  const morningDone = Object.values(morningChecks).filter(Boolean).length
  const nightDone = Object.values(nightChecks).filter(Boolean).length

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      <motion.div variants={item} className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-foreground)]">
          Skincare <span className="text-[var(--color-secondary)]">✨</span>
        </h1>
        <p className="text-[var(--color-muted-fg)] font-medium mt-1">{dayName}'s routine</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-5">
        {/* Morning Routine */}
        <motion.div variants={item} className="card-pink p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-extrabold flex items-center gap-2 text-[var(--color-foreground)]">
              <span className="w-9 h-9 bg-[var(--color-tertiary)] border-2 border-[var(--color-foreground)] rounded-full flex items-center justify-center text-base shadow-[2px_2px_0px_0px_var(--color-foreground)]">🌅</span>
              Morning
            </h2>
            <span className="badge bg-[var(--color-tertiary)] text-[var(--color-foreground)]">{morningDone}/{morningSteps.length}</span>
          </div>
          <div className="space-y-2.5">
            {morningSteps.map((step, i) => (
              <label key={step.id} className="flex items-center gap-3 cursor-pointer p-2 rounded-xl border-2 border-transparent hover:border-[var(--color-border)] transition-all group">
                <div
                  onClick={() => toggleMorning(step.id)}
                  className={`w-6 h-6 rounded-lg border-2 border-[var(--color-foreground)] flex items-center justify-center transition-all shrink-0 ${
                    morningChecks[step.id]
                      ? 'bg-[var(--color-quaternary)] text-white shadow-[2px_2px_0px_0px_var(--color-foreground)]'
                      : 'bg-white group-hover:bg-[var(--color-muted)]'
                  }`}
                >
                  {morningChecks[step.id] && <span className="text-xs font-bold">✓</span>}
                </div>
                <span className={`text-sm font-semibold ${morningChecks[step.id] ? 'line-through text-[var(--color-muted-fg)]' : 'text-[var(--color-foreground)]'}`}>
                  {step.name}
                </span>
              </label>
            ))}
          </div>
        </motion.div>

        {/* Night Routine */}
        <motion.div variants={item} className="card-accent p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-extrabold flex items-center gap-2 text-[var(--color-foreground)]">
              <span className="w-9 h-9 bg-[var(--color-accent)] border-2 border-[var(--color-foreground)] rounded-full flex items-center justify-center text-base text-white shadow-[2px_2px_0px_0px_var(--color-foreground)]">🌙</span>
              Night
            </h2>
            <span className="badge bg-[var(--color-accent)] text-white">{nightDone}/{nightRoutine.length}</span>
          </div>
          <div className="space-y-2.5">
            {nightRoutine.map((step) => (
              <label key={step.id} className="flex items-center gap-3 cursor-pointer p-2 rounded-xl border-2 border-transparent hover:border-[var(--color-border)] transition-all group">
                <div
                  onClick={() => toggleNight(step.id)}
                  className={`w-6 h-6 rounded-lg border-2 border-[var(--color-foreground)] flex items-center justify-center transition-all shrink-0 ${
                    nightChecks[step.id]
                      ? 'bg-[var(--color-accent)] text-white shadow-[2px_2px_0px_0px_var(--color-foreground)]'
                      : 'bg-white group-hover:bg-[var(--color-muted)]'
                  }`}
                >
                  {nightChecks[step.id] && <span className="text-xs font-bold">✓</span>}
                </div>
                <span className={`text-sm font-semibold ${nightChecks[step.id] ? 'line-through text-[var(--color-muted-fg)]' : 'text-[var(--color-foreground)]'}`}>
                  {step.name}
                </span>
              </label>
            ))}
          </div>
        </motion.div>

        {/* Serum Schedule */}
        <motion.div variants={item} className="lg:col-span-2 card-pop p-5 sm:p-6">
          <h2 className="text-lg font-extrabold flex items-center gap-2 text-[var(--color-foreground)] mb-4">
            <span className="w-9 h-9 bg-[var(--color-secondary)] border-2 border-[var(--color-foreground)] rounded-full flex items-center justify-center text-base text-white shadow-[2px_2px_0px_0px_var(--color-foreground)]">🧴</span>
            Serum Schedule
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3">
            {Object.entries(serumSchedule).map(([day, serums], i) => {
              const colors = ['var(--color-accent)', 'var(--color-secondary)', 'var(--color-tertiary)', 'var(--color-quaternary)']
              const isToday = day === dayName
              return (
                <div
                  key={day}
                  className={`p-3 rounded-xl border-2 border-[var(--color-foreground)] transition-all ${
                    isToday
                      ? 'bg-[var(--color-accent)]/10 shadow-[3px_3px_0px_0px_var(--color-accent)]'
                      : 'bg-white shadow-[2px_2px_0px_0px_var(--color-border)]'
                  }`}
                >
                  <p className={`text-xs font-bold uppercase tracking-wider mb-1.5 ${isToday ? 'text-[var(--color-accent)]' : 'text-[var(--color-muted-fg)]'}`}>
                    {day.slice(0, 3)}
                  </p>
                  {serums.map((s, j) => (
                    <div key={s} className="flex items-center gap-1.5 mb-1">
                      <div className="w-2 h-2 rounded-full border border-[var(--color-foreground)]" style={{ background: colors[(i + j) % 4] }} />
                      <span className="text-xs font-semibold text-[var(--color-foreground)]">{s}</span>
                    </div>
                  ))}
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
