export interface Exercise {
  name: string
  sets: number
  reps?: string
  seconds?: number
  notes?: string
  perSide?: boolean
  isSkill?: boolean
}

export interface WorkoutDay {
  day: number
  title: string
  isRest?: boolean
  isCircuit?: boolean
  circuitRounds?: number
  exercises: Exercise[]
  skills: Exercise[]
}

export const workoutPlan: WorkoutDay[] = [
  {
    day: 1,
    title: 'Push (Upper Body Width)',
    exercises: [
      { name: 'Wide Push-ups', sets: 4, reps: '12' },
      { name: 'Decline Push-ups', sets: 3, reps: '12' },
      { name: 'Pike Push-ups', sets: 5, reps: '10' },
      { name: 'Pseudo Planche Push-ups', sets: 4, reps: '8' },
      { name: 'Slow Push-ups', sets: 3, reps: '8', notes: '5 second eccentric' },
    ],
    skills: [
      { name: 'Wall Handstand Hold', sets: 5, seconds: 20, isSkill: true },
    ],
  },
  {
    day: 2,
    title: 'Core + Calisthenics',
    exercises: [
      { name: 'Hollow Body Hold', sets: 4, seconds: 30 },
      { name: 'Leg Raises', sets: 4, reps: '12' },
      { name: 'Plank', sets: 3, seconds: 60 },
      { name: 'L-Sit Hold', sets: 3, seconds: 20 },
    ],
    skills: [
      { name: 'Frog Stand', sets: 5, seconds: 20, isSkill: true },
    ],
  },
  {
    day: 3,
    title: 'Back + Posture',
    exercises: [
      { name: 'Towel Rows', sets: 5, reps: '12' },
      { name: 'Reverse Snow Angels', sets: 3, reps: '15' },
      { name: 'Floor Lat Pull', sets: 4, reps: '15' },
      { name: 'Superman Hold', sets: 4, seconds: 30 },
    ],
    skills: [
      { name: 'Handstand Kick-ups', sets: 10, reps: '1', notes: '10 attempts', isSkill: true },
    ],
  },
  {
    day: 4,
    title: 'Legs (Mass Builder)',
    exercises: [
      { name: 'Deep Squats', sets: 5, reps: '20', notes: '3 second eccentric' },
      { name: 'Bulgarian Split Squats', sets: 4, reps: '12', perSide: true },
      { name: 'Jump Squats', sets: 4, reps: '10' },
      { name: 'Single Leg Glute Bridges', sets: 4, reps: '15', perSide: true },
      { name: 'Wall Sit', sets: 3, seconds: 60 },
      { name: 'Calf Raises', sets: 5, reps: '25', notes: '2 second hold at top' },
    ],
    skills: [],
  },
  {
    day: 5,
    title: 'Shoulders + Planche Strength',
    exercises: [
      { name: 'Pike Push-ups', sets: 5, reps: '10' },
      { name: 'Diamond Push-ups', sets: 3, reps: '12' },
      { name: 'Shoulder Taps', sets: 3, reps: '20' },
      { name: 'Wall Lean Hold', sets: 3, seconds: 40 },
    ],
    skills: [
      { name: 'Tuck Planche Lean', sets: 3, seconds: 20, isSkill: true },
    ],
  },
  {
    day: 6,
    title: 'Full Body Calisthenics',
    isCircuit: true,
    circuitRounds: 4,
    exercises: [
      { name: 'Push-ups', sets: 4, reps: '15' },
      { name: 'Pike Push-ups', sets: 4, reps: '10' },
      { name: 'Squats', sets: 4, reps: '20' },
      { name: 'Superman Hold', sets: 4, seconds: 25 },
      { name: 'Plank', sets: 4, seconds: 40 },
    ],
    skills: [
      { name: 'Frog Stand', sets: 3, seconds: 20, isSkill: true },
      { name: 'Handstand Practice', sets: 5, reps: '1', notes: 'Practice kicks & holds', isSkill: true },
    ],
  },
  {
    day: 7,
    title: 'Rest Day',
    isRest: true,
    exercises: [],
    skills: [],
  },
]

export function getWorkoutDay(date: Date = new Date()): WorkoutDay {
  const startDate = new Date('2025-01-01')
  const diffDays = Math.floor((date.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))
  const dayIndex = ((diffDays % 7) + 7) % 7
  return workoutPlan[dayIndex]
}

export function getReducedWorkout(workout: WorkoutDay): WorkoutDay {
  if (workout.isRest) return workout
  return {
    ...workout,
    title: workout.title + ' (Tennis Mode)',
    exercises: workout.exercises.map(ex => ({
      ...ex,
      sets: Math.max(2, ex.sets - 1),
    })),
    skills: workout.skills.map(s => ({
      ...s,
      sets: Math.max(2, s.sets - 1),
    })),
  }
}
