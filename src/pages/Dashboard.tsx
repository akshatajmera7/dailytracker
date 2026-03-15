import { motion } from 'framer-motion'
import { useLocalStorage, getTodayKey } from '../hooks/useLocalStorage'
import { getWorkoutDay, getReducedWorkout } from '../data/workoutPlan'
import { getApplicableMorningSteps, nightRoutine } from '../data/skincareRoutine'
import { defaultHabits } from '../data/habits'
import { groomingTypes, isGroomingDue, getDaysSinceLastGrooming, logGrooming } from '../utils/grooming'
import { getDailyQuote } from '../data/quotes'
import { Link } from 'react-router-dom'
import TodoList from '../components/TodoList'

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
}
const item = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', damping: 15 } },
}

// Rotating decorative colors for cards
const cardStyles = ['card', 'card-pop', 'card-accent', 'card-pink']

export default function Dashboard() {
  const todayKey = getTodayKey()
  const today = new Date()
  const dayName = today.toLocaleDateString('en-US', { weekday: 'long' })
  const dateStr = today.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
  const quote = getDailyQuote()

  const [tennisPlayed, setTennisPlayed] = useLocalStorage(`tennis-${todayKey}`, false)
  const workout = tennisPlayed ? getReducedWorkout(getWorkoutDay()) : getWorkoutDay()
  const morningSteps = getApplicableMorningSteps()

  const [morningChecks, setMorningChecks] = useLocalStorage<Record<string, boolean>>(`skincare-morning-${todayKey}`, {})
  const [nightChecks, setNightChecks] = useLocalStorage<Record<string, boolean>>(`skincare-night-${todayKey}`, {})
  const [habitChecks, setHabitChecks] = useLocalStorage<Record<string, boolean>>(`habits-${todayKey}`, {})
  const [, setGroomingVersion] = useLocalStorage('grooming-version', 0)

  const toggleMorning = (id: string) => setMorningChecks(prev => ({ ...prev, [id]: !prev[id] }))
  const toggleNight = (id: string) => setNightChecks(prev => ({ ...prev, [id]: !prev[id] }))
  const toggleHabit = (id: string) => setHabitChecks(prev => ({ ...prev, [id]: !prev[id] }))

  const handleGrooming = (type: string) => {
    logGrooming(type)
    setGroomingVersion(v => v + 1)
  }

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      {/* Header */}
      <motion.div variants={item} className="mb-4 sm:mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-foreground)]">
          Good {today.getHours() < 12 ? 'Morning' : today.getHours() < 17 ? 'Afternoon' : 'Evening'}{' '}
          <span className="text-[var(--color-accent)]">👋</span>
        </h1>
        <p className="text-sm sm:text-base text-[var(--color-muted-fg)] font-medium mt-1">{dayName}, {dateStr}</p>
      </motion.div>

      {/* Motivational Quote */}
      <motion.div
        variants={item}
        className="card-accent p-4 sm:p-5 mb-4 sm:mb-6 relative overflow-hidden"
      >
        {/* Decorative shapes */}
        <div className="absolute -top-3 -right-3 w-12 h-12 bg-[var(--color-tertiary)] rounded-full border-2 border-[var(--color-foreground)] opacity-60" />
        <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-[var(--color-secondary)] rotate-45 border-2 border-[var(--color-foreground)] opacity-40" />
        <p className="text-xs sm:text-sm text-[var(--color-foreground)] leading-relaxed font-medium relative z-10">"{quote.text}"</p>
        <p className="text-xs font-bold text-[var(--color-accent)] mt-1.5 sm:mt-2 relative z-10">— {quote.author}</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
        {/* Today's Workout */}
        <motion.div variants={item} className="card-pop p-4 sm:p-5 hover-wiggle">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-[var(--color-foreground)] flex items-center gap-2">
              <span className="w-8 h-8 bg-[var(--color-accent)] border-2 border-[var(--color-foreground)] rounded-full flex items-center justify-center text-sm text-white shadow-[2px_2px_0px_0px_var(--color-foreground)]">💪</span>
              Workout
            </h2>
            <span className="badge bg-[var(--color-accent)] text-white">Day {workout.day}</span>
          </div>
          <p className="text-base font-bold text-[var(--color-foreground)] mb-1">{workout.title}</p>
          {!workout.isRest && (
            <p className="text-sm text-[var(--color-muted-fg)] mb-4">
              {workout.exercises.length} exercises · {workout.skills.length} skill{workout.skills.length !== 1 ? 's' : ''}
            </p>
          )}
          {workout.isRest ? (
            <p className="text-sm text-[var(--color-muted-fg)]">Stretching & mobility 🧘</p>
          ) : (
            <Link to="/workout" className="btn-candy text-sm px-4 py-2">
              Start Workout →
            </Link>
          )}
        </motion.div>

        {/* Tennis Toggle */}
        <motion.div variants={item} className="card p-4 sm:p-5 hover-wiggle">
          <h2 className="font-bold text-[var(--color-foreground)] flex items-center gap-2 mb-4">
            <span className="w-8 h-8 bg-[var(--color-tertiary)] border-2 border-[var(--color-foreground)] rounded-full flex items-center justify-center text-sm shadow-[2px_2px_0px_0px_var(--color-foreground)]">🎾</span>
            Tennis
          </h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[var(--color-muted-fg)] font-medium">Played Today?</p>
              {tennisPlayed && <p className="text-xs font-bold text-[var(--color-secondary)] mt-1">Intensity reduced</p>}
            </div>
            <button
              onClick={() => setTennisPlayed(!tennisPlayed)}
              className={`relative w-14 h-8 rounded-full border-2 border-[var(--color-foreground)] transition-colors duration-300 ${
                tennisPlayed ? 'bg-[var(--color-quaternary)]' : 'bg-[var(--color-muted)]'
              } shadow-[2px_2px_0px_0px_var(--color-foreground)]`}
            >
              <motion.div
                className="absolute top-0.5 left-0.5 w-6 h-6 bg-white border-2 border-[var(--color-foreground)] rounded-full"
                animate={{ x: tennisPlayed ? 24 : 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </button>
          </div>
        </motion.div>

        {/* Morning Skincare */}
        <motion.div variants={item} className="card-pink p-4 sm:p-5 hover-wiggle">
          <h2 className="font-bold text-[var(--color-foreground)] flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-[var(--color-secondary)] border-2 border-[var(--color-foreground)] rounded-full flex items-center justify-center text-sm text-white shadow-[2px_2px_0px_0px_var(--color-foreground)]">🌅</span>
            Morning
          </h2>
          <div className="space-y-2">
            {morningSteps.map((step) => (
              <label key={step.id} className="flex items-center gap-3 cursor-pointer group">
                <div
                  onClick={() => toggleMorning(step.id)}
                  className={`w-5 h-5 rounded-lg border-2 border-[var(--color-foreground)] flex items-center justify-center transition-all ${
                    morningChecks[step.id]
                      ? 'bg-[var(--color-quaternary)] text-white'
                      : 'bg-white group-hover:bg-[var(--color-muted)]'
                  }`}
                >
                  {morningChecks[step.id] && <span className="text-[10px] font-bold">✓</span>}
                </div>
                <span className={`text-sm font-medium ${morningChecks[step.id] ? 'line-through text-[var(--color-muted-fg)]' : 'text-[var(--color-foreground)]'}`}>
                  {step.name}
                </span>
              </label>
            ))}
          </div>
          <p className="mt-2 text-xs font-bold text-[var(--color-muted-fg)]">
            {Object.values(morningChecks).filter(Boolean).length}/{morningSteps.length}
          </p>
        </motion.div>

        {/* Night Routine */}
        <motion.div variants={item} className="card p-4 sm:p-5 hover-wiggle">
          <h2 className="font-bold text-[var(--color-foreground)] flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-[var(--color-accent)] border-2 border-[var(--color-foreground)] rounded-full flex items-center justify-center text-sm text-white shadow-[2px_2px_0px_0px_var(--color-foreground)]">🌙</span>
            Night
          </h2>
          <div className="space-y-2">
            {nightRoutine.map((step) => (
              <label key={step.id} className="flex items-center gap-3 cursor-pointer group">
                <div
                  onClick={() => toggleNight(step.id)}
                  className={`w-5 h-5 rounded-lg border-2 border-[var(--color-foreground)] flex items-center justify-center transition-all ${
                    nightChecks[step.id]
                      ? 'bg-[var(--color-accent)] text-white'
                      : 'bg-white group-hover:bg-[var(--color-muted)]'
                  }`}
                >
                  {nightChecks[step.id] && <span className="text-[10px] font-bold">✓</span>}
                </div>
                <span className={`text-sm font-medium ${nightChecks[step.id] ? 'line-through text-[var(--color-muted-fg)]' : 'text-[var(--color-foreground)]'}`}>
                  {step.name}
                </span>
              </label>
            ))}
          </div>
        </motion.div>

        {/* Daily Habits */}
        <motion.div variants={item} className="card-accent p-4 sm:p-5 hover-wiggle">
          <h2 className="font-bold text-[var(--color-foreground)] flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-[var(--color-quaternary)] border-2 border-[var(--color-foreground)] rounded-full flex items-center justify-center text-sm text-white shadow-[2px_2px_0px_0px_var(--color-foreground)]">✅</span>
            Habits
          </h2>
          <div className="space-y-2">
            {defaultHabits.map((habit) => (
              <label key={habit.id} className="flex items-center gap-3 cursor-pointer group">
                <div
                  onClick={() => toggleHabit(habit.id)}
                  className={`w-5 h-5 rounded-lg border-2 border-[var(--color-foreground)] flex items-center justify-center transition-all ${
                    habitChecks[habit.id]
                      ? 'bg-[var(--color-quaternary)] text-white'
                      : 'bg-white group-hover:bg-[var(--color-muted)]'
                  }`}
                >
                  {habitChecks[habit.id] && <span className="text-[10px] font-bold">✓</span>}
                </div>
                <span className="text-base mr-1">{habit.icon}</span>
                <span className={`text-sm font-medium ${habitChecks[habit.id] ? 'line-through text-[var(--color-muted-fg)]' : 'text-[var(--color-foreground)]'}`}>
                  {habit.name}
                </span>
              </label>
            ))}
          </div>
        </motion.div>

        {/* Grooming */}
        <motion.div variants={item} className="card-pop p-4 sm:p-5 hover-wiggle">
          <h2 className="font-bold text-[var(--color-foreground)] flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-[var(--color-secondary)] border-2 border-[var(--color-foreground)] rounded-full flex items-center justify-center text-sm text-white shadow-[2px_2px_0px_0px_var(--color-foreground)]">💈</span>
            Grooming
          </h2>
          <div className="space-y-3">
            {groomingTypes.map((g) => {
              const due = isGroomingDue(g.type, g.intervalDays)
              const daysSince = getDaysSinceLastGrooming(g.type)
              return (
                <div key={g.type} className={`p-3 rounded-xl border-2 border-[var(--color-foreground)] transition-all ${due ? 'bg-[var(--color-tertiary)]/20 shadow-[2px_2px_0px_0px_var(--color-tertiary)]' : 'bg-[var(--color-quaternary)]/10 shadow-[2px_2px_0px_0px_var(--color-quaternary)]'}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold flex items-center gap-1.5 text-[var(--color-foreground)]">
                        {g.icon} {g.label}
                      </p>
                      <p className="text-xs text-[var(--color-muted-fg)] font-medium mt-0.5">
                        {daysSince === null ? 'Never done' : `${daysSince}d ago`} · Every {g.intervalDays}d
                      </p>
                    </div>
                    {due && (
                      <button
                        onClick={() => handleGrooming(g.type)}
                        className="btn-candy bg-[var(--color-tertiary)] text-[var(--color-foreground)] text-xs px-3 py-1.5"
                      >
                        Done ✓
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* Todo List */}
        <motion.div variants={item} className="sm:col-span-2">
          <TodoList />
        </motion.div>
      </div>
    </motion.div>
  )
}
