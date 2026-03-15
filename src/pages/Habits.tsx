import { motion } from 'framer-motion'
import { useLocalStorage, getTodayKey } from '../hooks/useLocalStorage'
import { defaultHabits } from '../data/habits'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } }
const item = { hidden: { opacity: 0, y: 20, scale: 0.95 }, show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', damping: 15 } } }
const confetti = ['bg-[var(--color-accent)]', 'bg-[var(--color-secondary)]', 'bg-[var(--color-tertiary)]', 'bg-[var(--color-quaternary)]']
const shadowColors = ['#8B5CF6', '#F472B6', '#FBBF24', '#34D399']

export default function Habits() {
  const todayKey = getTodayKey()
  const [checks, setChecks] = useLocalStorage<Record<string, boolean>>(`habits-${todayKey}`, {})
  const toggle = (id: string) => setChecks(prev => ({ ...prev, [id]: !prev[id] }))

  const completedCount = Object.values(checks).filter(Boolean).length
  const pct = Math.round((completedCount / defaultHabits.length) * 100)

  const last7Days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); return d })
  const getStreak = (habitId: string) => {
    let streak = 0
    for (let i = 0; i < 30; i++) {
      const d = new Date(); d.setDate(d.getDate() - i)
      const key = d.toISOString().split('T')[0]
      const data = JSON.parse(localStorage.getItem(`habits-${key}`) || '{}')
      if (data[habitId]) streak++; else break
    }
    return streak
  }

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      <motion.div variants={item} className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-foreground)]">
          Daily Habits <span className="text-[var(--color-accent)]">✅</span>
        </h1>
        <p className="text-[var(--color-muted-fg)] font-medium mt-1">{completedCount}/{defaultHabits.length} completed</p>
      </motion.div>

      {/* Progress bar */}
      <motion.div variants={item} className="mb-6">
        <div className="h-4 bg-white border-2 border-[var(--color-foreground)] rounded-full overflow-hidden shadow-[3px_3px_0px_0px_var(--color-foreground)]">
          <motion.div
            className="h-full bg-gradient-to-r from-[var(--color-accent)] via-[var(--color-secondary)] to-[var(--color-quaternary)]"
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
        <p className="text-right text-xs font-bold text-[var(--color-accent)] mt-1">{pct}%</p>
      </motion.div>

      <div className="space-y-3">
        {defaultHabits.map((habit, i) => {
          const streak = getStreak(habit.id)
          return (
            <motion.div
              key={habit.id} variants={item}
              className="card p-4 hover-wiggle"
              style={{ boxShadow: `4px 4px 0px 0px ${shadowColors[i % 4]}` }}
            >
              <div className="flex items-center gap-3">
                <button
                  onClick={() => toggle(habit.id)}
                  className={`w-7 h-7 rounded-lg border-2 border-[var(--color-foreground)] flex items-center justify-center text-sm transition-all shrink-0 ${
                    checks[habit.id]
                      ? `${confetti[i % 4]} text-white shadow-[2px_2px_0px_0px_var(--color-foreground)]`
                      : 'bg-white hover:bg-[var(--color-muted)]'
                  }`}
                >
                  {checks[habit.id] ? '✓' : ''}
                </button>
                <span className="text-xl">{habit.icon}</span>
                <div className="flex-1 min-w-0">
                  <span className={`text-sm font-bold block ${checks[habit.id] ? 'line-through text-[var(--color-muted-fg)]' : 'text-[var(--color-foreground)]'}`}>
                    {habit.name}
                  </span>
                  {streak > 0 && <p className="text-xs font-bold text-[var(--color-tertiary)]">🔥 {streak} day streak</p>}
                </div>
              </div>
              <div className="flex gap-1 sm:gap-1.5 mt-3 ml-10">
                {last7Days.map((d, j) => {
                  const key = d.toISOString().split('T')[0]
                  const dayChecks = JSON.parse(localStorage.getItem(`habits-${key}`) || '{}')
                  const done = dayChecks[habit.id]
                  return (
                    <div
                      key={j}
                      className={`w-5 h-5 sm:w-6 sm:h-6 rounded-md border-2 border-[var(--color-foreground)] flex items-center justify-center text-[10px] sm:text-xs font-bold ${
                        done ? `${confetti[i % 4]} text-white` : key === todayKey ? 'bg-[var(--color-muted)]' : 'bg-white'
                      }`}
                    >
                      {d.toLocaleDateString('en-US', { weekday: 'narrow' })}
                    </div>
                  )
                })}
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
