import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'
import { getDateKey } from '../hooks/useLocalStorage'
import { defaultHabits } from '../data/habits'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } }
const item = { hidden: { opacity: 0, y: 20, scale: 0.95 }, show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', damping: 15 } } }

const chartTheme = {
  grid: '#E2E8F0',
  text: '#64748B',
  tooltip: { background: '#FFFFFF', border: '#1E293B' },
}

export default function Analytics() {
  const analytics = useMemo(() => {
    const last30 = Array.from({ length: 30 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (29 - i)); return d })

    const workoutData = last30.map(d => {
      const key = getDateKey(d)
      return { date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), completed: JSON.parse(localStorage.getItem(`workout-completed-${key}`) || 'false') ? 1 : 0 }
    })

    const tennisData = last30.map(d => {
      const key = getDateKey(d)
      return { date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), played: JSON.parse(localStorage.getItem(`tennis-${key}`) || 'false') ? 1 : 0 }
    })

    const habitData = last30.map(d => {
      const key = getDateKey(d)
      const checks = JSON.parse(localStorage.getItem(`habits-${key}`) || '{}')
      const completed = Object.values(checks).filter(Boolean).length
      return { date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), completed, total: defaultHabits.length, percentage: Math.round((completed / defaultHabits.length) * 100) }
    })

    const weightData: { date: string; weight: number }[] = []
    const metricsRaw = JSON.parse(localStorage.getItem('body-metrics') || '[]')
    metricsRaw.forEach((m: { date: string; weight: number }) => {
      if (m.weight) weightData.push({ date: new Date(m.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), weight: m.weight })
    })

    let workoutStreak = 0
    for (let i = workoutData.length - 1; i >= 0; i--) { if (workoutData[i].completed) workoutStreak++; else break }
    return { workoutData, tennisData, habitData, weightData, workoutStreak, tennisCount: tennisData.filter(d => d.played).length, workoutCount: workoutData.filter(d => d.completed).length }
  }, [])

  const statColors = ['var(--color-accent)', 'var(--color-tertiary)', 'var(--color-quaternary)', 'var(--color-secondary)']
  const shadowColors = ['#8B5CF6', '#FBBF24', '#34D399', '#F472B6']

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      <motion.div variants={item} className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-foreground)]">
          Analytics <span className="text-[var(--color-accent)]">📈</span>
        </h1>
        <p className="text-[var(--color-muted-fg)] font-medium mt-1">Last 30 days</p>
      </motion.div>

      <motion.div variants={item} className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-6 sm:mb-8">
        {[
          { val: analytics.workoutCount, label: 'Workouts', icon: '💪' },
          { val: `🔥 ${analytics.workoutStreak}`, label: 'Day Streak', icon: '🔥' },
          { val: analytics.tennisCount, label: 'Tennis', icon: '🎾' },
          { val: `${analytics.habitData.length > 0 ? Math.round(analytics.habitData.reduce((s, d) => s + d.percentage, 0) / analytics.habitData.length) : 0}%`, label: 'Avg Habits', icon: '✅' },
        ].map((s, i) => (
          <div
            key={i}
            className="card p-3 sm:p-5 hover-wiggle"
            style={{ boxShadow: `4px 4px 0px 0px ${shadowColors[i]}` }}
          >
            <p className="text-xl sm:text-3xl font-extrabold" style={{ color: statColors[i] }}>{s.val}</p>
            <p className="text-xs sm:text-sm text-[var(--color-muted-fg)] font-bold">{s.label}</p>
          </div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-5">
        <motion.div variants={item} className="card-pop p-4 sm:p-6 min-w-0 overflow-hidden">
          <h2 className="text-base font-extrabold text-[var(--color-foreground)] mb-4 flex items-center gap-2">
            <span className="w-7 h-7 bg-[var(--color-accent)] border-2 border-[var(--color-foreground)] rounded-lg flex items-center justify-center text-xs text-white">💪</span>
            Workout Consistency
          </h2>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={analytics.workoutData.slice(-14)}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: chartTheme.text, fontWeight: 600 }} />
              <YAxis tick={{ fontSize: 10, fill: chartTheme.text }} domain={[0, 1]} ticks={[0, 1]} />
              <Tooltip contentStyle={{ background: chartTheme.tooltip.background, border: `2px solid ${chartTheme.tooltip.border}`, borderRadius: 16, fontWeight: 600, boxShadow: '4px 4px 0px 0px #E2E8F0' }} />
              <Bar dataKey="completed" fill="#8B5CF6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div variants={item} className="card p-4 sm:p-6 min-w-0 overflow-hidden" style={{ boxShadow: '6px 6px 0px 0px #34D399' }}>
          <h2 className="text-base font-extrabold text-[var(--color-foreground)] mb-4 flex items-center gap-2">
            <span className="w-7 h-7 bg-[var(--color-quaternary)] border-2 border-[var(--color-foreground)] rounded-lg flex items-center justify-center text-xs text-white">✅</span>
            Habit Rate
          </h2>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={analytics.habitData.slice(-14)}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: chartTheme.text, fontWeight: 600 }} />
              <YAxis tick={{ fontSize: 10, fill: chartTheme.text }} domain={[0, 100]} unit="%" />
              <Tooltip contentStyle={{ background: chartTheme.tooltip.background, border: `2px solid ${chartTheme.tooltip.border}`, borderRadius: 16, fontWeight: 600, boxShadow: '4px 4px 0px 0px #E2E8F0' }} />
              <defs>
                <linearGradient id="habitGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34D399" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#34D399" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="percentage" stroke="#34D399" fill="url(#habitGrad)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div variants={item} className="card p-4 sm:p-6 min-w-0 overflow-hidden" style={{ boxShadow: '6px 6px 0px 0px #FBBF24' }}>
          <h2 className="text-base font-extrabold text-[var(--color-foreground)] mb-4 flex items-center gap-2">
            <span className="w-7 h-7 bg-[var(--color-tertiary)] border-2 border-[var(--color-foreground)] rounded-lg flex items-center justify-center text-xs">🎾</span>
            Tennis
          </h2>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={analytics.tennisData.slice(-14)}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: chartTheme.text, fontWeight: 600 }} />
              <YAxis tick={{ fontSize: 10, fill: chartTheme.text }} domain={[0, 1]} ticks={[0, 1]} />
              <Tooltip contentStyle={{ background: chartTheme.tooltip.background, border: `2px solid ${chartTheme.tooltip.border}`, borderRadius: 16, fontWeight: 600, boxShadow: '4px 4px 0px 0px #E2E8F0' }} />
              <Bar dataKey="played" fill="#FBBF24" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div variants={item} className="card-pink p-4 sm:p-6 min-w-0 overflow-hidden">
          <h2 className="text-base font-extrabold text-[var(--color-foreground)] mb-4 flex items-center gap-2">
            <span className="w-7 h-7 bg-[var(--color-secondary)] border-2 border-[var(--color-foreground)] rounded-lg flex items-center justify-center text-xs text-white">⚖️</span>
            Weight
          </h2>
          {analytics.weightData.length > 0 ? (
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={analytics.weightData}>
                <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: chartTheme.text, fontWeight: 600 }} />
                <YAxis tick={{ fontSize: 10, fill: chartTheme.text }} domain={['auto', 'auto']} />
                <Tooltip contentStyle={{ background: chartTheme.tooltip.background, border: `2px solid ${chartTheme.tooltip.border}`, borderRadius: 16, fontWeight: 600, boxShadow: '4px 4px 0px 0px #E2E8F0' }} />
                <Line type="monotone" dataKey="weight" stroke="#F472B6" strokeWidth={3} dot={{ fill: '#F472B6', r: 5, stroke: '#1E293B', strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[180px] flex items-center justify-center text-[var(--color-muted-fg)] text-sm font-semibold">No weight data yet.</div>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}
