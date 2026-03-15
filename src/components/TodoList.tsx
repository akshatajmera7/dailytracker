import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Todo {
  id: string
  text: string
  done: boolean
}

export default function TodoList() {
  const todayKey = new Date().toISOString().split('T')[0]
  const storageKey = `todos-${todayKey}`

  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem(storageKey)
    return saved ? JSON.parse(saved) : []
  })
  const [input, setInput] = useState('')

  useEffect(() => { localStorage.setItem(storageKey, JSON.stringify(todos)) }, [todos, storageKey])

  const addTodo = () => {
    if (!input.trim()) return
    setTodos(prev => [...prev, { id: Date.now().toString(), text: input.trim(), done: false }])
    setInput('')
  }

  const toggle = (id: string) => setTodos(p => p.map(t => t.id === id ? { ...t, done: !t.done } : t))
  const remove = (id: string) => setTodos(p => p.filter(t => t.id !== id))

  const completed = todos.filter(t => t.done).length
  const total = todos.length
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0

  const accentColors = ['bg-[var(--color-accent)]', 'bg-[var(--color-secondary)]', 'bg-[var(--color-tertiary)]', 'bg-[var(--color-quaternary)]']

  return (
    <div className="card-pop p-4 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-extrabold flex items-center gap-2">
          <span className="w-8 h-8 bg-[var(--color-tertiary)] border-2 border-[var(--color-foreground)] rounded-full flex items-center justify-center text-sm shadow-[2px_2px_0px_0px_var(--color-foreground)]">📝</span>
          Today's Tasks
        </h2>
        {total > 0 && (
          <span className="badge bg-[var(--color-muted)]">{pct}%</span>
        )}
      </div>

      {/* Progress bar */}
      {total > 0 && (
        <div className="h-3 bg-[var(--color-muted)] border-2 border-[var(--color-foreground)] rounded-full mb-4 overflow-hidden">
          <motion.div
            className="h-full bg-[var(--color-quaternary)]"
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
      )}

      {/* Add form */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTodo()}
          placeholder="Add a task..."
          className="input-pop text-sm flex-1"
        />
        <button onClick={addTodo} className="btn-candy text-sm px-4 py-2">
          Add
        </button>
      </div>

      {/* Todo list */}
      <div className="space-y-2">
        <AnimatePresence>
          {todos.map((todo, i) => (
            <motion.div
              key={todo.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className={`flex items-center gap-3 p-3 rounded-xl border-2 border-[var(--color-foreground)] transition-all ${
                todo.done ? 'bg-[var(--color-muted)]' : 'bg-white'
              } shadow-[2px_2px_0px_0px_var(--color-border)]`}
            >
              <button
                onClick={() => toggle(todo.id)}
                className={`w-6 h-6 rounded-lg border-2 border-[var(--color-foreground)] flex items-center justify-center text-xs shrink-0 transition-all ${
                  todo.done ? `${accentColors[i % 4]} text-white` : 'bg-white hover:bg-[var(--color-muted)]'
                }`}
              >
                {todo.done && '✓'}
              </button>
              <span className={`text-sm font-medium flex-1 ${todo.done ? 'line-through text-[var(--color-muted-fg)]' : ''}`}>
                {todo.text}
              </span>
              <button
                onClick={() => remove(todo.id)}
                className="w-6 h-6 rounded-full border-2 border-[var(--color-border)] flex items-center justify-center text-[10px] text-[var(--color-muted-fg)] hover:bg-[var(--color-danger)] hover:text-white hover:border-[var(--color-foreground)] transition-all"
              >
                ✕
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
        {todos.length === 0 && (
          <p className="text-center text-sm text-[var(--color-muted-fg)] py-6">No tasks yet — add one above! 🎯</p>
        )}
      </div>
    </div>
  )
}
