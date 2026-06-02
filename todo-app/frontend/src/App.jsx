import { useState, useEffect, useCallback } from 'react'
import { todosApi } from './api'
import TodoForm from './components/TodoForm'
import TodoItem from './components/TodoItem'
import StatsBar from './components/StatsBar'
import styles from './App.module.css'

const FILTERS = ['all', 'pending', 'completed']

export default function App() {
  const [todos, setTodos] = useState([])
  const [stats, setStats] = useState(null)
  const [filter, setFilter] = useState('all')
  const [priority, setPriority] = useState('')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selected, setSelected] = useState(new Set())
  const [showForm, setShowForm] = useState(false)
  const [bulkLoading, setBulkLoading] = useState(false)

  const fetchAll = useCallback(async () => {
    setLoading(true); setError('')
    try {
      const params = {}
      if (filter === 'pending') params.completed = 'false'
      if (filter === 'completed') params.completed = 'true'
      if (priority) params.priority = priority
      if (search) params.search = search

      const [todosRes, statsRes] = await Promise.all([
        todosApi.list(params),
        todosApi.stats(),
      ])
      setTodos(todosRes.data)
      setStats(statsRes.data)
    } catch {
      setError('Failed to load tasks. Is the Django server running?')
    } finally {
      setLoading(false)
    }
  }, [filter, priority, search])

  useEffect(() => { fetchAll() }, [fetchAll])

  const handleCreate = async (data) => {
    await todosApi.create(data)
    setShowForm(false)
    fetchAll()
  }

  const handleToggle = async (id, completed) => {
    await todosApi.patch(id, { completed })
    fetchAll()
  }

  const handleUpdate = async (id, data) => {
    await todosApi.update(id, data)
    fetchAll()
  }

  const handleDelete = async (id) => {
    await todosApi.delete(id)
    setSelected(s => { const n = new Set(s); n.delete(id); return n })
    fetchAll()
  }

  const toggleSelect = (id) => {
    setSelected(s => {
      const n = new Set(s)
      n.has(id) ? n.delete(id) : n.add(id)
      return n
    })
  }

  const selectAll = () => {
    if (selected.size === todos.length) {
      setSelected(new Set())
    } else {
      setSelected(new Set(todos.map(t => t.id)))
    }
  }

  const handleBulkDelete = async () => {
    if (!selected.size || !confirm(`Delete ${selected.size} task(s)?`)) return
    setBulkLoading(true)
    try {
      await todosApi.bulkDelete([...selected])
      setSelected(new Set())
      fetchAll()
    } finally { setBulkLoading(false) }
  }

  const handleBulkComplete = async (completed) => {
    if (!selected.size) return
    setBulkLoading(true)
    try {
      await todosApi.bulkComplete([...selected], completed)
      setSelected(new Set())
      fetchAll()
    } finally { setBulkLoading(false) }
  }

  return (
    <div className={styles.layout}>
      {/* Decorative background */}
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.bgBlob1} />
        <div className={styles.bgBlob2} />
      </div>

      <div className={styles.container}>
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.brand}>
            <h1 className={styles.logo}>Taskr</h1>
            <span className={styles.tagline}>Stay organised. Ship it.</span>
          </div>
          <button className={styles.addBtn} onClick={() => setShowForm(v => !v)}>
            <span className={`${styles.addIcon} ${showForm ? styles.rotate : ''}`}>+</span>
            {showForm ? 'Cancel' : 'New task'}
          </button>
        </header>

        {/* Stats */}
        {stats && (
          <div className={styles.statsWrap}>
            <StatsBar stats={stats} />
          </div>
        )}

        {/* Add form */}
        {showForm && (
          <div className={styles.formCard}>
            <TodoForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
          </div>
        )}

        {/* Filters */}
        <div className={styles.toolbar}>
          <div className={styles.filters}>
            {FILTERS.map(f => (
              <button
                key={f}
                className={`${styles.filterBtn} ${filter === f ? styles.active : ''}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <div className={styles.right}>
            <select
              className={styles.select}
              value={priority}
              onChange={e => setPriority(e.target.value)}
            >
              <option value="">All priorities</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <div className={styles.searchWrap}>
              <svg className={styles.searchIcon} width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input
                className={styles.search}
                type="text"
                placeholder="Search…"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Bulk actions */}
        {selected.size > 0 && (
          <div className={styles.bulk}>
            <span className={styles.bulkCount}>{selected.size} selected</span>
            <div className={styles.bulkActions}>
              <button className={styles.bulkBtn} onClick={() => handleBulkComplete(true)} disabled={bulkLoading}>Mark done</button>
              <button className={styles.bulkBtn} onClick={() => handleBulkComplete(false)} disabled={bulkLoading}>Mark pending</button>
              <button className={`${styles.bulkBtn} ${styles.bulkDel}`} onClick={handleBulkDelete} disabled={bulkLoading}>Delete</button>
            </div>
          </div>
        )}

        {/* List */}
        <div className={styles.listHeader}>
          {todos.length > 0 && (
            <button className={styles.selectAll} onClick={selectAll}>
              {selected.size === todos.length ? '✓ Deselect all' : '○ Select all'}
            </button>
          )}
          <span className={styles.count}>{todos.length} task{todos.length !== 1 ? 's' : ''}</span>
        </div>

        {error && <div className={styles.errorBanner}>{error}</div>}

        {loading ? (
          <div className={styles.loading}>
            <div className={styles.spinner} />
            Loading tasks…
          </div>
        ) : todos.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>✦</span>
            <p>{search || filter !== 'all' || priority ? 'No tasks match your filters.' : "You're all clear. Add a task to get started."}</p>
          </div>
        ) : (
          <ul className={styles.list}>
            {todos.map(todo => (
              <li key={todo.id} className={styles.listItem}>
                <TodoItem
                  todo={todo}
                  onToggle={handleToggle}
                  onUpdate={handleUpdate}
                  onDelete={handleDelete}
                  selected={selected.has(todo.id)}
                  onSelect={toggleSelect}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
