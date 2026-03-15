import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocalStorage, getTodayKey } from '../hooks/useLocalStorage'
import { getWorkoutDay, getReducedWorkout, workoutPlan } from '../data/workoutPlan'
import WorkoutPlayer from '../components/WorkoutPlayer'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } }
const item = { hidden: { opacity: 0, y: 20, scale: 0.95 }, show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', damping: 15 } } }

const confetti = ['bg-[var(--color-accent)]', 'bg-[var(--color-secondary)]', 'bg-[var(--color-tertiary)]', 'bg-[var(--color-quaternary)]']

export default function Workout() {
  const todayKey = getTodayKey()
  const [tennisPlayed] = useLocalStorage(`tennis-${todayKey}`, false)
  const [completed, setCompleted] = useLocalStorage(`workout-completed-${todayKey}`, false)
  const [selectedDay, setSelectedDay] = useState<number | null>(null)
  const [showPlayer, setShowPlayer] = useState(false)

  const baseWorkout = selectedDay !== null ? workoutPlan[selectedDay] : getWorkoutDay()
  const displayWorkout = tennisPlayed && selectedDay === null ? getReducedWorkout(baseWorkout) : baseWorkout

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-foreground)]">
            Workout <span className="text-[var(--color-accent)]">💪</span>
          </h1>
          <p className="text-[var(--color-muted-fg)] font-medium mt-1">Day {displayWorkout.day} — {displayWorkout.title}</p>
        </div>
        <div className="flex items-center gap-3">
          {tennisPlayed && <span className="badge bg-[var(--color-tertiary)] text-[var(--color-foreground)]">🎾 Tennis Mode</span>}
          {completed && <span className="badge bg-[var(--color-quaternary)] text-white">✓ Done</span>}
        </div>
      </motion.div>

      {/* Day Selector */}
      <motion.div variants={item} className="flex gap-1.5 sm:gap-2 mb-4 sm:mb-6 overflow-x-auto pb-2 no-scrollbar">
        {workoutPlan.map((w, i) => (
          <button
            key={i}
            onClick={() => setSelectedDay(i === getWorkoutDay().day - 1 ? null : i)}
            className={`shrink-0 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold transition-all border-2 border-[var(--color-foreground)] ${
              (selectedDay === null ? getWorkoutDay().day - 1 : selectedDay) === i
                ? `${confetti[i % 4]} text-white shadow-[3px_3px_0px_0px_var(--color-foreground)]`
                : 'bg-white text-[var(--color-foreground)] hover:bg-[var(--color-muted)]'
            }`}
          >
            D{w.day}
          </button>
        ))}
      </motion.div>

      {displayWorkout.isRest ? (
        <motion.div variants={item} className="card-accent p-8 text-center">
          <span className="text-5xl block mb-4">🧘</span>
          <h2 className="text-2xl font-extrabold text-[var(--color-foreground)]">Rest Day</h2>
          <p className="text-[var(--color-muted-fg)] font-medium mt-2">Light stretching & mobility work</p>
        </motion.div>
      ) : (
        <>
          <motion.div variants={item} className="mb-6">
            <button
              onClick={() => setShowPlayer(true)}
              className="w-full sm:w-auto btn-candy text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 justify-center sm:justify-start"
            >
              <span className="text-2xl">▶</span> Start Workout
            </button>
          </motion.div>

          {displayWorkout.exercises.length > 0 && (
            <motion.div variants={item} className="mb-6">
              <h2 className="text-lg font-extrabold text-[var(--color-foreground)] mb-3 flex items-center gap-2">
                <span className="w-7 h-7 bg-[var(--color-accent)] border-2 border-[var(--color-foreground)] rounded-lg flex items-center justify-center text-xs text-white">💪</span>
                Exercises
              </h2>
              <div className="space-y-2">
                {displayWorkout.exercises.map((ex, i) => (
                  <div key={ex.name} className={`card p-3 sm:p-4 flex items-center gap-3 hover-wiggle`} style={{ boxShadow: `4px 4px 0px 0px ${['#8B5CF6','#F472B6','#FBBF24','#34D399'][i % 4]}` }}>
                    <span className={`w-8 h-8 ${confetti[i % 4]} text-white border-2 border-[var(--color-foreground)] rounded-lg flex items-center justify-center text-xs font-bold`}>
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-[var(--color-foreground)] truncate">{ex.name}</p>
                      <p className="text-xs text-[var(--color-muted-fg)] font-medium">
                        {ex.sets}×{ex.reps ? `${ex.reps} reps` : `${ex.seconds}s`}
                        {ex.perSide ? ' /side' : ''}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {displayWorkout.skills.length > 0 && (
            <motion.div variants={item}>
              <h2 className="text-lg font-extrabold text-[var(--color-foreground)] mb-3 flex items-center gap-2">
                <span className="w-7 h-7 bg-[var(--color-tertiary)] border-2 border-[var(--color-foreground)] rounded-lg flex items-center justify-center text-xs">⭐</span>
                Skills
              </h2>
              <div className="space-y-2">
                {displayWorkout.skills.map((sk, i) => (
                  <div key={sk.name} className="card p-3 sm:p-4 flex items-center gap-3 hover-wiggle" style={{ boxShadow: '4px 4px 0px 0px #FBBF24' }}>
                    <span className="w-8 h-8 bg-[var(--color-tertiary)] border-2 border-[var(--color-foreground)] rounded-lg flex items-center justify-center text-xs font-bold">
                      ⭐
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-[var(--color-foreground)] truncate">{sk.name}</p>
                      <p className="text-xs text-[var(--color-muted-fg)] font-medium">
                        {sk.sets}×{sk.reps ? `${sk.reps} reps` : `${sk.seconds}s`}
                      </p>
                      {sk.notes && <p className="text-xs text-[var(--color-accent)] mt-0.5">{sk.notes}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </>
      )}

      <AnimatePresence>
        {showPlayer && (
          <WorkoutPlayer
            workout={displayWorkout}
            onClose={() => setShowPlayer(false)}
            onComplete={() => { setCompleted(true); setShowPlayer(false) }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  )
}
