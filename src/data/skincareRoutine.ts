export interface SkincareStep {
  id: string
  name: string
  order: number
  conditional?: {
    days: number[]  // 0=Sun, 1=Mon, ... 6=Sat
    description: string
  }
}

export const morningRoutine: SkincareStep[] = [
  { id: 'morning-facewash', name: 'Face Wash', order: 1 },
  { id: 'morning-vitc', name: 'Vitamin C Serum', order: 2 },
  {
    id: 'morning-vite',
    name: 'Vitamin E Serum',
    order: 3,
    conditional: {
      days: [1, 3, 5, 0], // Mon, Wed, Fri, Sun
      description: 'Mon, Wed, Fri, Sun only',
    },
  },
  { id: 'morning-moisturizer', name: 'Moisturizer', order: 4 },
  { id: 'morning-sunscreen', name: 'Sunscreen SPF 50', order: 5 },
]

export const nightRoutine: SkincareStep[] = [
  { id: 'night-brush', name: 'Brush Teeth', order: 1 },
  { id: 'night-facewash', name: 'Face Wash', order: 2 },
  { id: 'night-moisturizer', name: 'Moisturizer', order: 3 },
  { id: 'night-sleep', name: 'Sleep', order: 4 },
]

export function isVitaminEDay(date: Date = new Date()): boolean {
  const day = date.getDay()
  return [1, 3, 5, 0].includes(day) // Mon, Wed, Fri, Sun
}

export function getApplicableMorningSteps(date: Date = new Date()): SkincareStep[] {
  return morningRoutine.filter(step => {
    if (!step.conditional) return true
    return step.conditional.days.includes(date.getDay())
  })
}

export const serumSchedule: Record<string, string[]> = {
  Monday: ['Vitamin C', 'Vitamin E'],
  Tuesday: ['Vitamin C'],
  Wednesday: ['Vitamin C', 'Vitamin E'],
  Thursday: ['Vitamin C'],
  Friday: ['Vitamin C', 'Vitamin E'],
  Saturday: ['Vitamin C'],
  Sunday: ['Vitamin C', 'Vitamin E'],
}
