import { useState } from 'react'
import styles from './TodoForm.module.css'

const EMPTY = { title: '', description: '', priority: 'medium', due_date: '' }

export default function TodoForm({ initial = null, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial ? {
    title: initial.title,
    description: initial.description || '',
    priority: initial.priority,
    due_date: initial.due_date || '',
  } : EMPTY)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title.trim()) { setError('Title is required'); return }
    setLoading(true); setError('')
    try {
      await onSubmit({ ...form, title: form.title.trim() })
      if (!initial) setForm(EMPTY)
    } catch (err) {
      setError(err?.response?.data?.title?.[0] || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <input
          className={styles.input}
          type="text"
          placeholder="What needs to be done?"
          value={form.title}
          onChange={e => set('title', e.target.value)}
          autoFocus
          maxLength={255}
        />
      </div>
      <div className={styles.field}>
        <textarea
          className={styles.textarea}
          placeholder="Add a description (optional)"
          value={form.description}
          onChange={e => set('description', e.target.value)}
          rows={2}
        />
      </div>
      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label}>Priority</label>
          <div className={styles.priorities}>
            {['low', 'medium', 'high'].map(p => (
              <button
                key={p}
                type="button"
                className={`${styles.priorityBtn} ${styles[p]} ${form.priority === p ? styles.active : ''}`}
                onClick={() => set('priority', p)}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Due date</label>
          <input
            className={styles.dateInput}
            type="date"
            value={form.due_date}
            onChange={e => set('due_date', e.target.value)}
          />
        </div>
      </div>
      {error && <p className={styles.error}>{error}</p>}
      <div className={styles.actions}>
        {onCancel && (
          <button type="button" className={styles.cancel} onClick={onCancel}>
            Cancel
          </button>
        )}
        <button type="submit" className={styles.submit} disabled={loading}>
          {loading ? 'Saving…' : initial ? 'Save changes' : 'Add task'}
        </button>
      </div>
    </form>
  )
}
