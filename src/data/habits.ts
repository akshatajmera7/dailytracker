export interface Habit {
  id: string
  name: string
  icon: string
}

export const defaultHabits: Habit[] = [
  { id: 'dry-fruits', name: 'Dry Fruits Eaten', icon: '🥜' },
  { id: 'personal-tracker', name: 'Personal Tracker', icon: '📝' },
  { id: 'back-acne-lotion', name: 'Back Acne Lotion Applied', icon: '🧴' },
  { id: 'tennis', name: 'Tennis Played', icon: '🎾' },
  { id: 'workout', name: 'Workout Completed', icon: '💪' },
]
