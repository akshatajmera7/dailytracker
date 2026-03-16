import { useState, useEffect, useRef } from 'react'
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
              <span className="text-2xl">▶</span> Start Guided Workout
            </button>
          </motion.div>

          <ExerciseList
            exercises={displayWorkout.exercises}
            type="Exercises"
            icon="💪"
            iconBg="var(--color-accent)"
            todayKey={todayKey}
          />

          <ExerciseList
            exercises={displayWorkout.skills}
            type="Skills"
            icon="⭐"
            iconBg="var(--color-tertiary)"
            todayKey={todayKey}
          />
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

function ExerciseList({ exercises, type, icon, iconBg, todayKey }: {
  exercises: any[],
  type: string,
  icon: string,
  iconBg: string,
  todayKey: string
}) {
  if (exercises.length === 0) return null

  return (
    <motion.div variants={item} className="mb-6">
      <h2 className="text-lg font-extrabold text-[var(--color-foreground)] mb-3 flex items-center gap-2">
        <span className="w-7 h-7 border-2 border-[var(--color-foreground)] rounded-lg flex items-center justify-center text-xs text-white" style={{ backgroundColor: iconBg }}>
          {icon}
        </span>
        {type}
      </h2>
      <div className="space-y-3">
        {exercises.map((ex, i) => (
          <ExerciseItem key={ex.name} exercise={ex} index={i} todayKey={todayKey} />
        ))}
      </div>
    </motion.div>
  )
}

function ExerciseItem({ exercise, index, todayKey }: { exercise: any, index: number, todayKey: string }) {
  const [setsDone, setSetsDone] = useLocalStorage<boolean[]>(
    `workout-sets-${todayKey}-${exercise.name}`,
    new Array(exercise.sets).fill(false)
  )

  // Sync array length with exercise sets (e.g. for Tennis Mode)
  useEffect(() => {
    if (setsDone.length !== exercise.sets) {
      if (setsDone.length < exercise.sets) {
        setSetsDone([...setsDone, ...new Array(exercise.sets - setsDone.length).fill(false)])
      } else {
        setSetsDone(setsDone.slice(0, exercise.sets))
      }
    }
  }, [exercise.sets, setsDone.length, setSetsDone])

  const [timerRunning, setTimerRunning] = useState(false)
  const [timeLeft, setTimeLeft] = useState(exercise.seconds || 0)
  const timerRef = useRef<number | null>(null)

  const toggleSet = (idx: number) => {
    const newSets = [...setsDone]
    newSets[idx] = !newSets[idx]
    setSetsDone(newSets)
  }

  const startTimer = () => {
    if (timerRunning) {
      if (timerRef.current) clearInterval(timerRef.current)
      setTimerRunning(false)
      return
    }

    setTimerRunning(true)
    setTimeLeft(exercise.seconds || 0)
    timerRef.current = window.setInterval(() => {
      setTimeLeft((prev: number) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current)
          setTimerRunning(false)
          // Find first undone set and check it
          const firstUndone = setsDone.findIndex(s => !s)
          if (firstUndone !== -1) toggleSet(firstUndone)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  useEffect(() => {
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [])

  const allDone = setsDone.every(s => s)
  const confetti = ['#8B5CF6','#F472B6','#FBBF24','#34D399']

  return (
    <div
      className={`card p-4 flex flex-col gap-3 transition-opacity ${allDone ? 'opacity-60' : ''}`}
      style={{ boxShadow: `4px 4px 0px 0px ${confetti[index % 4]}` }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className={`w-8 h-8 rounded-lg border-2 border-[var(--color-foreground)] flex items-center justify-center text-xs font-bold text-white`} style={{ backgroundColor: confetti[index % 4] }}>
            {index + 1}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-bold text-[var(--color-foreground)] truncate">{exercise.name}</p>
            <p className="text-xs text-[var(--color-muted-fg)] font-medium">
              {exercise.sets}×{exercise.reps ? `${exercise.reps} reps` : `${exercise.seconds}s`}
              {exercise.perSide ? ' /side' : ''}
              {exercise.isSkill ? ' • Skill' : ''}
            </p>
          </div>
        </div>

        {exercise.seconds && (
          <button
            onClick={startTimer}
            className={`px-3 py-1.5 rounded-lg border-2 border-[var(--color-foreground)] text-xs font-bold transition-all shadow-[2px_2px_0px_0px_var(--color-foreground)] ${
              timerRunning ? 'bg-[var(--color-accent)] text-white' : 'bg-white text-[var(--color-foreground)] hover:bg-[var(--color-muted)]'
            }`}
          >
            {timerRunning ? `⏳ ${timeLeft}s` : '⏱️ Timer'}
          </button>
        )}
      </div>

      {exercise.notes && (
        <p className="text-[10px] text-[var(--color-muted-fg)] bg-[var(--color-muted)] px-2 py-1 rounded-md border-l-2 border-[var(--color-accent)]">
          {exercise.notes}
        </p>
      )}

      {/* Checkboxes for sets */}
      <div className="flex flex-wrap gap-2 pt-1">
        {setsDone.map((done, i) => (
          <button
            key={i}
            onClick={() => toggleSet(i)}
            className={`w-9 h-9 rounded-lg border-2 border-[var(--color-foreground)] flex items-center justify-center text-[10px] font-black transition-all ${
              done
                ? 'bg-[var(--color-quaternary)] text-white shadow-none translate-x-[2px] translate-y-[2px]'
                : 'bg-white text-[var(--color-foreground)] shadow-[2px_2px_0px_0px_var(--color-foreground)] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_var(--color-foreground)]'
            }`}
          >
            {done ? '✓' : i + 1}
          </button>
        ))}
      </div>
    </div>
  )
}
