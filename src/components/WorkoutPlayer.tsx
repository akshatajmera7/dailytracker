import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import CircularTimer from './CircularTimer'
import type { Exercise, WorkoutDay } from '../data/workoutPlan'

interface WorkoutPlayerProps {
  workout: WorkoutDay
  onClose: () => void
  onComplete: () => void
}

type Phase = 'exercise' | 'rest' | 'complete'
const REST_DURATION = 60
const SLOW_SPEED = 0.5

export default function WorkoutPlayer({ workout, onClose, onComplete }: WorkoutPlayerProps) {
  const allExercises = [...workout.exercises, ...workout.skills]
  const [exerciseIndex, setExerciseIndex] = useState(0)
  const [currentSet, setCurrentSet] = useState(1)
  const [phase, setPhase] = useState<Phase>('exercise')
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [speed, setSpeed] = useState(1)
  const intervalRef = useRef<number | null>(null)

  const currentExercise = allExercises[exerciseIndex]
  const isTimedExercise = !!currentExercise?.seconds
  const totalExercises = allExercises.length

  useEffect(() => {
    if (currentExercise?.seconds && phase === 'exercise') setTimeRemaining(currentExercise.seconds)
    if (phase === 'rest') setTimeRemaining(REST_DURATION)
  }, [exerciseIndex, phase, currentExercise?.seconds])

  useEffect(() => {
    if (isPaused || phase === 'complete' || (phase === 'exercise' && !isTimedExercise)) return
    intervalRef.current = window.setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 0.1) { if (phase === 'exercise') handleSetComplete(); else if (phase === 'rest') setPhase('exercise'); return 0 }
        return prev - (0.1 * speed)
      })
    }, 100)
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [isPaused, phase, isTimedExercise, speed])

  const handleSetComplete = useCallback(() => {
    if (currentSet < currentExercise.sets) { setCurrentSet(p => p + 1); setPhase('rest') }
    else if (exerciseIndex < totalExercises - 1) { setExerciseIndex(p => p + 1); setCurrentSet(1); setPhase('rest') }
    else { setPhase('complete'); onComplete() }
  }, [currentSet, currentExercise?.sets, exerciseIndex, totalExercises, onComplete])

  const handleSkip = () => {
    if (exerciseIndex < totalExercises - 1) { setExerciseIndex(p => p + 1); setCurrentSet(1); setPhase('exercise') }
    else { setPhase('complete'); onComplete() }
  }

  if (phase === 'complete') {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-50 bg-[var(--color-background)] bg-dots flex flex-col items-center justify-center px-4">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 12 }} className="text-8xl mb-6">🎉</motion.div>
        <h2 className="text-3xl font-extrabold text-[var(--color-foreground)] mb-2">Workout Complete!</h2>
        <p className="text-[var(--color-muted-fg)] font-medium mb-8">{workout.title} — Day {workout.day}</p>
        <button onClick={onClose} className="btn-candy text-lg px-8 py-3">Done 🎯</button>
      </motion.div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-[var(--color-background)] bg-dots flex flex-col">
      <div className="flex items-center justify-between p-4 border-b-2 border-[var(--color-foreground)] bg-[var(--color-card)]">
        <button onClick={onClose} className="btn-outline text-sm px-3 py-1.5">✕ Close</button>
        <div className="text-center">
          <p className="text-[10px] font-bold text-[var(--color-muted-fg)] uppercase tracking-wider">Day {workout.day}</p>
          <p className="text-sm font-bold text-[var(--color-foreground)]">{workout.title}</p>
        </div>
        <span className="badge bg-[var(--color-accent)] text-white">{exerciseIndex + 1}/{totalExercises}</span>
      </div>

      {/* Progress */}
      <div className="h-2 bg-[var(--color-muted)] border-b-2 border-[var(--color-foreground)]">
        <motion.div className="h-full bg-[var(--color-accent)]" animate={{ width: `${((exerciseIndex + (currentSet / currentExercise.sets)) / totalExercises) * 100}%` }} transition={{ duration: 0.3 }} />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6">
        <AnimatePresence mode="wait">
          <motion.div key={`${exerciseIndex}-${phase}`} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ type: 'spring', damping: 15 }} className="flex flex-col items-center">
            {phase === 'rest' ? (
              <>
                <p className="text-lg font-bold text-[var(--color-quaternary)] mb-6">⏳ Rest Time</p>
                <CircularTimer duration={REST_DURATION} remaining={timeRemaining} size={180} color="#34D399" label="seconds" />
              </>
            ) : (
              <>
                <div className="mb-6 text-center">
                  <span className="badge bg-[var(--color-tertiary)] text-[var(--color-foreground)] mb-2 inline-flex">
                    {currentExercise.isSkill ? '⭐ Skill' : `Exercise ${exerciseIndex + 1}`}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--color-foreground)] mt-2">{currentExercise.name}</h2>
                  {currentExercise.notes && <p className="text-sm text-[var(--color-muted-fg)] mt-1">{currentExercise.notes}</p>}
                  {currentExercise.perSide && <span className="badge bg-[var(--color-secondary)] text-white mt-2 inline-flex text-[10px]">Per side</span>}
                </div>
                {isTimedExercise ? (
                  <CircularTimer duration={currentExercise.seconds!} remaining={timeRemaining} size={180} label="seconds" sublabel={`Set ${currentSet}/${currentExercise.sets}`} />
                ) : (
                  <div className="flex flex-col items-center">
                    <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full border-4 border-[var(--color-foreground)] flex flex-col items-center justify-center bg-white shadow-[6px_6px_0px_0px_var(--color-accent)]">
                      <span className="text-4xl sm:text-5xl font-extrabold text-[var(--color-accent)]">{currentExercise.reps}</span>
                      <span className="text-xs font-bold text-[var(--color-muted-fg)] uppercase tracking-wider mt-1">reps</span>
                    </div>
                    <span className="badge bg-[var(--color-muted)] text-[var(--color-foreground)] mt-4">Set {currentSet}/{currentExercise.sets}</span>
                  </div>
                )}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="p-4 sm:p-6 border-t-2 border-[var(--color-foreground)] bg-[var(--color-card)]">
        <div className="flex items-center justify-center gap-3 sm:gap-4 max-w-md mx-auto">
          <button onClick={() => setSpeed(s => s === 1 ? SLOW_SPEED : 1)} className={`w-12 h-12 rounded-full border-2 border-[var(--color-foreground)] flex items-center justify-center text-sm font-bold transition-all ${speed === SLOW_SPEED ? 'bg-[var(--color-tertiary)] shadow-[2px_2px_0px_0px_var(--color-foreground)]' : 'bg-white hover:bg-[var(--color-muted)]'}`}>
            {speed === SLOW_SPEED ? '½×' : '1×'}
          </button>
          <button onClick={() => setIsPaused(!isPaused)} className="w-16 h-16 rounded-full bg-[var(--color-accent)] text-white flex items-center justify-center text-2xl border-2 border-[var(--color-foreground)] shadow-[4px_4px_0px_0px_var(--color-foreground)] hover:shadow-[6px_6px_0px_0px_var(--color-foreground)] hover:translate-x-[-2px] hover:translate-y-[-2px] active:shadow-[2px_2px_0px_0px_var(--color-foreground)] active:translate-x-[2px] active:translate-y-[2px] transition-all">
            {isPaused ? '▶' : '⏸'}
          </button>
          {phase === 'exercise' && !isTimedExercise && (
            <button onClick={handleSetComplete} className="btn-candy bg-[var(--color-quaternary)] text-sm px-4 py-3">
              Done ✓
            </button>
          )}
          <button onClick={handleSkip} className="w-12 h-12 rounded-full border-2 border-[var(--color-foreground)] flex items-center justify-center text-lg bg-white hover:bg-[var(--color-muted)] transition-all">⏭</button>
        </div>
      </div>
    </motion.div>
  )
}
