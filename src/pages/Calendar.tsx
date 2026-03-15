import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getDateKey } from '../hooks/useLocalStorage'
import { getWorkoutDay } from '../data/workoutPlan'
import { defaultHabits } from '../data/habits'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.03 } } }
const item = { hidden: { opacity: 0, y: 10, scale: 0.95 }, show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', damping: 15 } } }
const confetti = ['#8B5CF6', '#F472B6', '#FBBF24', '#34D399']

export default function Calendar() {
  const today = new Date()
  const [currentMonth, setCurrentMonth] = useState(today.getMonth())
  const [currentYear, setCurrentYear] = useState(today.getFullYear())
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()
  const firstDay = new Date(currentYear, currentMonth, 1).getDay()
  const monthName = new Date(currentYear, currentMonth).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  const days = useMemo(() => {
    return Array.from({ length: daysInMonth }, (_, i) => {
      const date = new Date(currentYear, currentMonth, i + 1)
      const key = getDateKey(date)
      const habitData = JSON.parse(localStorage.getItem(`habits-${key}`) || '{}')
      const morningData = JSON.parse(localStorage.getItem(`skincare-morning-${key}`) || '{}')
      const nightData = JSON.parse(localStorage.getItem(`skincare-night-${key}`) || '{}')
      const workoutDone = JSON.parse(localStorage.getItem(`workout-completed-${key}`) || 'false')
      const tennis = JSON.parse(localStorage.getItem(`tennis-${key}`) || 'false')
      return {
        date: i + 1, key,
        workout: workoutDone, tennis,
        habits: Object.values(habitData).filter(Boolean).length,
        totalHabits: defaultHabits.length,
        skincare: Object.values(morningData).filter(Boolean).length + Object.values(nightData).filter(Boolean).length,
        isToday: key === getDateKey(today),
      }
    })
  }, [currentMonth, currentYear])

  const prevMonth = () => { if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1) } else setCurrentMonth(m => m - 1) }
  const nextMonth = () => { if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1) } else setCurrentMonth(m => m + 1) }

  const getSelectedDayDetails = () => {
    if (!selectedDate) return null
    const d = days.find(d => d.key === selectedDate)
    if (!d) return null
    const habitData = JSON.parse(localStorage.getItem(`habits-${selectedDate}`) || '{}')
    const date = new Date(selectedDate)
    const workout = getWorkoutDay(date)
    return { ...d, habitDetails: defaultHabits.map(h => ({ ...h, done: !!habitData[h.id] })), workoutDay: workout }
  }

  const selectedDetails = getSelectedDayDetails()

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      <motion.div variants={item} className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-foreground)]">
          Calendar <span className="text-[var(--color-accent)]">📅</span>
        </h1>
        <p className="text-[var(--color-muted-fg)] font-medium mt-1">Activity history</p>
      </motion.div>

      <motion.div variants={item} className="card-pop p-3 sm:p-6 mb-4 sm:mb-6">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <button onClick={prevMonth} className="w-10 h-10 rounded-xl border-2 border-[var(--color-foreground)] flex items-center justify-center hover:bg-[var(--color-muted)] transition-all bg-white shadow-[2px_2px_0px_0px_var(--color-foreground)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]">←</button>
          <h2 className="text-base sm:text-xl font-extrabold text-[var(--color-foreground)]">{monthName}</h2>
          <button onClick={nextMonth} className="w-10 h-10 rounded-xl border-2 border-[var(--color-foreground)] flex items-center justify-center hover:bg-[var(--color-muted)] transition-all bg-white shadow-[2px_2px_0px_0px_var(--color-foreground)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]">→</button>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-2">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
            <div key={`${d}-${i}`} className="text-center text-[10px] sm:text-xs font-bold text-[var(--color-muted-fg)] py-1 sm:py-2 uppercase tracking-wider">{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstDay }).map((_, i) => <div key={`e-${i}`} className="aspect-square" />)}
          {days.map((day) => {
            const hasActivity = day.workout || day.tennis || day.habits > 0 || day.skincare > 0
            return (
              <motion.div
                key={day.key} variants={item}
                onClick={() => setSelectedDate(day.key === selectedDate ? null : day.key)}
                className={`aspect-square rounded-lg sm:rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all text-[10px] sm:text-xs font-bold border-2 ${
                  day.isToday ? 'bg-[var(--color-accent)] text-white border-[var(--color-foreground)] shadow-[2px_2px_0px_0px_var(--color-foreground)]'
                    : selectedDate === day.key ? 'bg-[var(--color-tertiary)] text-[var(--color-foreground)] border-[var(--color-foreground)]'
                    : hasActivity ? 'border-[var(--color-border)] hover:border-[var(--color-foreground)] bg-white'
                    : 'border-transparent hover:bg-[var(--color-muted)]'
                }`}
              >
                <span>{day.date}</span>
                {hasActivity && (
                  <div className="flex gap-0.5 mt-0.5 flex-wrap justify-center">
                    {day.workout && <span className="w-1.5 h-1.5 rounded-full" style={{ background: confetti[0] }} />}
                    {day.tennis && <span className="w-1.5 h-1.5 rounded-full" style={{ background: confetti[2] }} />}
                    {day.habits > 0 && <span className="w-1.5 h-1.5 rounded-full" style={{ background: confetti[3] }} />}
                    {day.skincare > 0 && <span className="w-1.5 h-1.5 rounded-full" style={{ background: confetti[1] }} />}
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedDetails && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <div className="card-accent p-5 sm:p-6">
              <h3 className="text-lg font-extrabold text-[var(--color-foreground)] mb-4">
                {new Date(selectedDate!).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className={`p-4 rounded-xl border-2 border-[var(--color-foreground)] ${selectedDetails.workout ? 'bg-[var(--color-quaternary)]/10 shadow-[3px_3px_0px_0px_var(--color-quaternary)]' : 'bg-white shadow-[2px_2px_0px_0px_var(--color-border)]'}`}>
                  <p className="text-sm font-bold text-[var(--color-foreground)]">💪 Day {selectedDetails.workoutDay.day} — {selectedDetails.workoutDay.title}</p>
                  <p className={`text-xs font-bold mt-1 ${selectedDetails.workout ? 'text-[var(--color-quaternary)]' : 'text-[var(--color-muted-fg)]'}`}>{selectedDetails.workout ? '✓ Completed' : '✗ Not done'}</p>
                </div>
                <div className={`p-4 rounded-xl border-2 border-[var(--color-foreground)] ${selectedDetails.tennis ? 'bg-[var(--color-tertiary)]/10 shadow-[3px_3px_0px_0px_var(--color-tertiary)]' : 'bg-white shadow-[2px_2px_0px_0px_var(--color-border)]'}`}>
                  <p className="text-sm font-bold text-[var(--color-foreground)]">🎾 Tennis</p>
                  <p className={`text-xs font-bold mt-1 ${selectedDetails.tennis ? 'text-[var(--color-tertiary)]' : 'text-[var(--color-muted-fg)]'}`}>{selectedDetails.tennis ? '✓ Played' : '✗ Not played'}</p>
                </div>
                <div className="p-4 rounded-xl border-2 border-[var(--color-foreground)] bg-white shadow-[2px_2px_0px_0px_var(--color-border)]">
                  <p className="text-sm font-bold text-[var(--color-foreground)] mb-2">✅ Habits — {selectedDetails.habits}/{selectedDetails.totalHabits}</p>
                  <div className="space-y-1">
                    {selectedDetails.habitDetails.map(h => (
                      <p key={h.id} className={`text-xs font-semibold flex items-center gap-1.5 ${h.done ? 'text-[var(--color-quaternary)]' : 'text-[var(--color-muted-fg)]'}`}>
                        <span>{h.done ? '✓' : '✗'}</span> {h.name}
                      </p>
                    ))}
                  </div>
                </div>
                <div className="p-4 rounded-xl border-2 border-[var(--color-foreground)] bg-white shadow-[2px_2px_0px_0px_var(--color-border)]">
                  <p className="text-sm font-bold text-[var(--color-foreground)]">✨ Skincare — {selectedDetails.skincare} steps</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
