import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } }
const item = { hidden: { opacity: 0, y: 20, scale: 0.95 }, show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', damping: 15 } } }

export default function Settings() {
  const [supabaseUrl, setSupabaseUrl] = useState('')
  const [supabaseKey, setSupabaseKey] = useState('')
  const [connected, setConnected] = useState(false)

  useEffect(() => {
    setSupabaseUrl(import.meta.env.VITE_SUPABASE_URL || '')
    setSupabaseKey(import.meta.env.VITE_SUPABASE_ANON_KEY || '')
    setConnected(!!(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY))
  }, [])

  const clearData = () => {
    if (confirm('This will clear all local data. Continue?')) {
      localStorage.clear()
      window.location.reload()
    }
  }

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      <motion.div variants={item} className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-foreground)]">
          Settings <span className="text-[var(--color-accent)]">⚙️</span>
        </h1>
        <p className="text-[var(--color-muted-fg)] font-medium mt-1">Configure your tracker</p>
      </motion.div>

      <div className="space-y-5">
        {/* Supabase */}
        <motion.div variants={item} className="card-accent p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-extrabold text-[var(--color-foreground)] flex items-center gap-2">
              <span className="w-9 h-9 bg-[var(--color-accent)] border-2 border-[var(--color-foreground)] rounded-lg flex items-center justify-center text-sm text-white shadow-[2px_2px_0px_0px_var(--color-foreground)]">🔌</span>
              Supabase
            </h2>
            <div className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded-full border-2 border-[var(--color-foreground)] ${connected ? 'bg-[var(--color-quaternary)]' : 'bg-[var(--color-danger)]'} shadow-[2px_2px_0px_0px_var(--color-foreground)]`} />
              <span className="text-xs font-bold text-[var(--color-muted-fg)]">{connected ? 'Connected' : 'Not connected'}</span>
            </div>
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-[var(--color-foreground)] mb-1.5 uppercase tracking-wider">Project URL</label>
              <input type="text" value={supabaseUrl} readOnly className="input-pop text-sm bg-[var(--color-muted)]" placeholder="Set in .env" />
            </div>
            <div>
              <label className="block text-xs font-bold text-[var(--color-foreground)] mb-1.5 uppercase tracking-wider">Anon Key</label>
              <input type="password" value={supabaseKey} readOnly className="input-pop text-sm bg-[var(--color-muted)]" placeholder="Set in .env" />
            </div>
            <p className="text-xs text-[var(--color-muted-fg)] font-medium">
              Set <code className="text-[var(--color-accent)] font-bold">VITE_SUPABASE_URL</code> and <code className="text-[var(--color-accent)] font-bold">VITE_SUPABASE_ANON_KEY</code> in your <code className="font-bold">.env</code> file.
            </p>
          </div>
        </motion.div>

        {/* Data */}
        <motion.div variants={item} className="card p-5 sm:p-6" style={{ boxShadow: '6px 6px 0px 0px #EF4444' }}>
          <h2 className="text-lg font-extrabold text-[var(--color-foreground)] mb-4 flex items-center gap-2">
            <span className="w-9 h-9 bg-[var(--color-danger)] border-2 border-[var(--color-foreground)] rounded-lg flex items-center justify-center text-sm text-white shadow-[2px_2px_0px_0px_var(--color-foreground)]">⚠️</span>
            Danger Zone
          </h2>
          <p className="text-sm text-[var(--color-muted-fg)] font-medium mb-4">
            Clear all locally stored data. This cannot be undone!
          </p>
          <button
            onClick={clearData}
            className="btn-candy bg-[var(--color-danger)] text-sm"
          >
            🗑️ Clear All Data
          </button>
        </motion.div>

        {/* About */}
        <motion.div variants={item} className="card-pop p-5 sm:p-6">
          <h2 className="text-lg font-extrabold text-[var(--color-foreground)] mb-3 flex items-center gap-2">
            <span className="w-9 h-9 bg-[var(--color-tertiary)] border-2 border-[var(--color-foreground)] rounded-lg flex items-center justify-center text-sm shadow-[2px_2px_0px_0px_var(--color-foreground)]">ℹ️</span>
            About
          </h2>
          <div className="space-y-2 text-sm text-[var(--color-muted-fg)] font-medium">
            <p>Personal Body Tracker v1.0</p>
            <p>Built with React, TypeScript, TailwindCSS, Framer Motion, and Recharts.</p>
            <p>Data is stored locally in your browser. Connect Supabase for cloud sync.</p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
