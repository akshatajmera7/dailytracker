import { getDateKey } from '../hooks/useLocalStorage'

export interface GroomingReminder {
  type: 'face' | 'body'
  label: string
  intervalDays: number
  icon: string
}

export const groomingTypes: GroomingReminder[] = [
  { type: 'face', label: 'Face Trimming', intervalDays: 4, icon: '✂️' },
  { type: 'body', label: 'Body Hair Trimming', intervalDays: 17, icon: '🪒' },
]

export function getLastGroomingDate(type: string): string | null {
  const logs = JSON.parse(localStorage.getItem('grooming-logs') || '{}')
  return logs[type] || null
}

export function logGrooming(type: string): void {
  const logs = JSON.parse(localStorage.getItem('grooming-logs') || '{}')
  logs[type] = getDateKey(new Date())
  localStorage.setItem('grooming-logs', JSON.stringify(logs))
}

export function getDaysSinceLastGrooming(type: string): number | null {
  const lastDate = getLastGroomingDate(type)
  if (!lastDate) return null
  const today = new Date()
  const last = new Date(lastDate)
  return Math.floor((today.getTime() - last.getTime()) / (1000 * 60 * 60 * 24))
}

export function isGroomingDue(type: string, intervalDays: number): boolean {
  const days = getDaysSinceLastGrooming(type)
  if (days === null) return true // Never done before
  return days >= intervalDays
}
