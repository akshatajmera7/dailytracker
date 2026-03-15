import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { path: '/', label: 'Dashboard', icon: '📊' },
  { path: '/workout', label: 'Workout', icon: '💪' },
  { path: '/habits', label: 'Habits', icon: '✅' },
  { path: '/skincare', label: 'Skincare', icon: '✨' },
  { path: '/calendar', label: 'Calendar', icon: '📅' },
  { path: '/analytics', label: 'Analytics', icon: '📈' },
  { path: '/body-metrics', label: 'Metrics', icon: '⚖️' },
  { path: '/settings', label: 'Settings', icon: '⚙️' },
]

const confettiColors = ['bg-[var(--color-accent)]', 'bg-[var(--color-secondary)]', 'bg-[var(--color-tertiary)]', 'bg-[var(--color-quaternary)]']

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen flex bg-[var(--color-background)] bg-dots overflow-x-hidden w-full">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-[var(--color-card)] border-r-2 border-[var(--color-foreground)] fixed h-full z-30">
        <div className="p-6 border-b-2 border-[var(--color-foreground)]">
          <h1 className="text-xl font-extrabold font-[var(--font-heading)] flex items-center gap-2">
            <span className="w-9 h-9 bg-[var(--color-accent)] border-2 border-[var(--color-foreground)] rounded-full flex items-center justify-center text-base text-white shadow-[2px_2px_0px_0px_var(--color-foreground)]">🏋️</span>
            <span className="text-[var(--color-foreground)]">Body <span className="text-[var(--color-accent)]">Tracker</span></span>
          </h1>
        </div>
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item, i) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 border-2 ${
                  isActive
                    ? `${confettiColors[i % 4]} text-white border-[var(--color-foreground)] shadow-[3px_3px_0px_0px_var(--color-foreground)]`
                    : 'text-[var(--color-foreground)] border-transparent hover:bg-[var(--color-muted)] hover:border-[var(--color-border)]'
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t-2 border-[var(--color-foreground)]">
          <p className="text-xs text-[var(--color-muted-fg)] text-center font-semibold">v1.0 · Playful Edition ✨</p>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-14 bg-[var(--color-card)] border-b-2 border-[var(--color-foreground)] flex items-center justify-between px-4 z-40">
        <h1 className="text-lg font-extrabold flex items-center gap-2">
          <span className="w-8 h-8 bg-[var(--color-accent)] border-2 border-[var(--color-foreground)] rounded-full flex items-center justify-center text-sm text-white">🏋️</span>
          <span>Body <span className="text-[var(--color-accent)]">Tracker</span></span>
        </h1>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="w-10 h-10 rounded-xl border-2 border-[var(--color-foreground)] flex items-center justify-center text-lg bg-[var(--color-tertiary)] shadow-[2px_2px_0px_0px_var(--color-foreground)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all"
        >
          {sidebarOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 bg-black/30 z-40"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="lg:hidden fixed left-0 top-0 bottom-0 w-72 bg-[var(--color-card)] border-r-2 border-[var(--color-foreground)] z-50 overflow-y-auto"
            >
              <div className="p-6 border-b-2 border-[var(--color-foreground)]">
                <h1 className="text-xl font-extrabold flex items-center gap-2">
                  <span className="w-9 h-9 bg-[var(--color-accent)] border-2 border-[var(--color-foreground)] rounded-full flex items-center justify-center text-base text-white">🏋️</span>
                  Body <span className="text-[var(--color-accent)]">Tracker</span>
                </h1>
              </div>
              <nav className="p-3 space-y-1">
                {navItems.map((item, i) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 border-2 ${
                        isActive
                          ? `${confettiColors[i % 4]} text-white border-[var(--color-foreground)] shadow-[3px_3px_0px_0px_var(--color-foreground)]`
                          : 'text-[var(--color-foreground)] border-transparent hover:bg-[var(--color-muted)]'
                      }`
                    }
                  >
                    <span className="text-lg">{item.icon}</span>
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 min-h-screen min-w-0 overflow-x-hidden">
        <div className="pt-16 lg:pt-8 pb-20 lg:pb-8 px-3 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full overflow-hidden">
          <Outlet />
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-[var(--color-card)] border-t-2 border-[var(--color-foreground)] z-30" style={{ paddingBottom: 'env(safe-area-inset-bottom, 0)' }}>
        <div className="flex overflow-x-auto no-scrollbar py-1.5 px-1 gap-0.5">
          {navItems.map((item, i) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center shrink-0 min-w-[3.5rem] gap-0.5 px-1.5 py-1 rounded-xl text-[9px] font-bold transition-all ${
                  isActive ? `${confettiColors[i % 4].replace('bg-', 'text-')}` : 'text-[var(--color-muted-fg)]'
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              <span className="truncate w-full text-center">{item.label.split(' ')[0]}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  )
}
