import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useLocalStorage } from '../hooks/useLocalStorage'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } }
const item = { hidden: { opacity: 0, y: 20, scale: 0.95 }, show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', damping: 15 } } }

interface BodyMetric {
  date: string
  weight: number
  waist?: number
  chest?: number
  thigh?: number
}

export default function BodyMetrics() {
  const [metrics, setMetrics] = useLocalStorage<BodyMetric[]>('body-metrics', [])
  const [weight, setWeight] = useState('')
  const [waist, setWaist] = useState('')
  const [chest, setChest] = useState('')
  const [thigh, setThigh] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!weight) return
    const entry: BodyMetric = {
      date: new Date().toISOString().split('T')[0],
      weight: parseFloat(weight),
      ...(waist && { waist: parseFloat(waist) }),
      ...(chest && { chest: parseFloat(chest) }),
      ...(thigh && { thigh: parseFloat(thigh) }),
    }
    setMetrics(prev => [...prev.filter(m => m.date !== entry.date), entry].sort((a, b) => a.date.localeCompare(b.date)))
    setWeight(''); setWaist(''); setChest(''); setThigh('')
  }

  const chartData = useMemo(() => metrics.slice(-30).map(m => ({ ...m, date: new Date(m.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) })), [metrics])
  const latestMetric = metrics[metrics.length - 1]
  const prevMetric = metrics.length > 1 ? metrics[metrics.length - 2] : null
  const weightDiff = latestMetric && prevMetric ? (latestMetric.weight - prevMetric.weight).toFixed(1) : null

  const statColors = ['#8B5CF6', '#FBBF24', '#34D399', '#F472B6']

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      <motion.div variants={item} className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-foreground)]">
          Body Metrics <span className="text-[var(--color-accent)]">⚖️</span>
        </h1>
        <p className="text-[var(--color-muted-fg)] font-medium mt-1">Track measurements</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-5">
        <motion.div variants={item} className="card-accent p-5 sm:p-6">
          <h2 className="text-lg font-extrabold text-[var(--color-foreground)] mb-5 flex items-center gap-2">
            <span className="w-8 h-8 bg-[var(--color-accent)] border-2 border-[var(--color-foreground)] rounded-lg flex items-center justify-center text-sm text-white shadow-[2px_2px_0px_0px_var(--color-foreground)]">📝</span>
            Log
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[var(--color-foreground)] mb-1.5 uppercase tracking-wider">Weight (kg) <span className="text-[var(--color-danger)]">*</span></label>
              <input type="number" step="0.1" value={weight} onChange={e => setWeight(e.target.value)} placeholder="e.g. 70.5" className="input-pop text-sm" required />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-[var(--color-foreground)] mb-1.5 uppercase tracking-wider">Waist</label>
                <input type="number" step="0.1" value={waist} onChange={e => setWaist(e.target.value)} placeholder="cm" className="input-pop text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-[var(--color-foreground)] mb-1.5 uppercase tracking-wider">Chest</label>
                <input type="number" step="0.1" value={chest} onChange={e => setChest(e.target.value)} placeholder="cm" className="input-pop text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-[var(--color-foreground)] mb-1.5 uppercase tracking-wider">Thigh</label>
                <input type="number" step="0.1" value={thigh} onChange={e => setThigh(e.target.value)} placeholder="cm" className="input-pop text-sm" />
              </div>
            </div>
            <button type="submit" className="btn-candy w-full justify-center py-3">
              Log Measurements 📐
            </button>
          </form>
        </motion.div>

        <motion.div variants={item} className="space-y-4">
          {latestMetric ? (
            <div className="card-pop p-5 sm:p-6">
              <h2 className="text-lg font-extrabold text-[var(--color-foreground)] mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-[var(--color-tertiary)] border-2 border-[var(--color-foreground)] rounded-lg flex items-center justify-center text-sm shadow-[2px_2px_0px_0px_var(--color-foreground)]">📊</span>
                Latest
              </h2>
              <p className="text-xs font-bold text-[var(--color-muted-fg)] mb-3 uppercase tracking-wider">{new Date(latestMetric.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl border-2 border-[var(--color-foreground)]" style={{ boxShadow: `3px 3px 0px 0px ${statColors[0]}` }}>
                  <p className="text-2xl font-extrabold" style={{ color: statColors[0] }}>{latestMetric.weight}</p>
                  <p className="text-xs font-bold text-[var(--color-muted-fg)]">Weight (kg)</p>
                  {weightDiff && <p className={`text-xs font-bold mt-1 ${parseFloat(weightDiff) > 0 ? 'text-[var(--color-danger)]' : 'text-[var(--color-quaternary)]'}`}>{parseFloat(weightDiff) > 0 ? '↑' : '↓'} {Math.abs(parseFloat(weightDiff))} kg</p>}
                </div>
                {latestMetric.waist && <div className="p-3 rounded-xl border-2 border-[var(--color-foreground)]" style={{ boxShadow: `3px 3px 0px 0px ${statColors[1]}` }}><p className="text-2xl font-extrabold" style={{ color: statColors[1] }}>{latestMetric.waist}</p><p className="text-xs font-bold text-[var(--color-muted-fg)]">Waist</p></div>}
                {latestMetric.chest && <div className="p-3 rounded-xl border-2 border-[var(--color-foreground)]" style={{ boxShadow: `3px 3px 0px 0px ${statColors[2]}` }}><p className="text-2xl font-extrabold" style={{ color: statColors[2] }}>{latestMetric.chest}</p><p className="text-xs font-bold text-[var(--color-muted-fg)]">Chest</p></div>}
                {latestMetric.thigh && <div className="p-3 rounded-xl border-2 border-[var(--color-foreground)]" style={{ boxShadow: `3px 3px 0px 0px ${statColors[3]}` }}><p className="text-2xl font-extrabold" style={{ color: statColors[3] }}>{latestMetric.thigh}</p><p className="text-xs font-bold text-[var(--color-muted-fg)]">Thigh</p></div>}
              </div>
            </div>
          ) : (
            <div className="card-pop p-12 text-center">
              <span className="text-5xl block mb-4">⚖️</span>
              <p className="text-[var(--color-muted-fg)] font-bold">No data yet.</p>
            </div>
          )}
        </motion.div>
      </div>

      {chartData.length > 1 && (
        <motion.div variants={item} className="mt-5 card-pop p-5 sm:p-6 min-w-0 overflow-hidden">
          <h2 className="text-lg font-extrabold text-[var(--color-foreground)] mb-4 flex items-center gap-2">
            <span className="w-8 h-8 bg-[var(--color-secondary)] border-2 border-[var(--color-foreground)] rounded-lg flex items-center justify-center text-sm text-white shadow-[2px_2px_0px_0px_var(--color-foreground)]">📉</span>
            Weight Progress
          </h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748B', fontWeight: 600 }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} domain={['auto', 'auto']} />
              <Tooltip contentStyle={{ background: '#FFFFFF', border: '2px solid #1E293B', borderRadius: 16, fontWeight: 600, boxShadow: '4px 4px 0px 0px #E2E8F0' }} />
              <Line type="monotone" dataKey="weight" stroke="#8B5CF6" strokeWidth={3} dot={{ fill: '#8B5CF6', r: 5, stroke: '#1E293B', strokeWidth: 2 }} activeDot={{ r: 7 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      )}

      {metrics.length > 0 && (
        <motion.div variants={item} className="mt-5 card p-5 sm:p-6">
          <h2 className="text-lg font-extrabold text-[var(--color-foreground)] mb-4">History</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-[var(--color-foreground)]">
                  {['Date', 'Weight', 'Waist', 'Chest', 'Thigh'].map(h => (
                    <th key={h} className={`${h === 'Date' ? 'text-left' : 'text-right'} py-2 text-xs font-bold text-[var(--color-muted-fg)] uppercase tracking-wider`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[...metrics].reverse().slice(0, 10).map(m => (
                  <tr key={m.date} className="border-b-2 border-[var(--color-border)]">
                    <td className="py-2.5 font-semibold text-[var(--color-foreground)]">{new Date(m.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</td>
                    <td className="py-2.5 text-right font-bold text-[var(--color-accent)]">{m.weight} kg</td>
                    <td className="py-2.5 text-right text-[var(--color-muted-fg)] font-medium">{m.waist ?? '—'}</td>
                    <td className="py-2.5 text-right text-[var(--color-muted-fg)] font-medium">{m.chest ?? '—'}</td>
                    <td className="py-2.5 text-right text-[var(--color-muted-fg)] font-medium">{m.thigh ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}
