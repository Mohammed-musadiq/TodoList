import { useState } from 'react'
import TodoForm from './TodoForm'
import styles from './TodoItem.module.css'

const PRIORITY_ICONS = { low: '↓', medium: '→', high: '↑' }

function formatDate(str) {
  if (!str) return null
  const [y, m, d] = str.split('-')
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' }).format(new Date(y, m - 1, d))
}

function isOverdue(due_date, completed) {
  if (!due_date || completed) return false
  return new Date(due_date) < new Date(new Date().toDateString())
}

export default function TodoItem({ todo, onToggle, onUpdate, onDelete, selected, onSelect }) {
  const [editing, setEditing] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const handleUpdate = async (data) => {
    await onUpdate(todo.id, data)
    setEditing(false)
  }

  const handleDelete = async () => {
    setDeleting(true)
    await onDelete(todo.id)
  }

  const overdue = isOverdue(todo.due_date, todo.completed)

  return (
    <div className={`${styles.item} ${todo.completed ? styles.completed : ''} ${editing ? styles.expandedItem : ''}`}>
      {!editing ? (
        <div className={styles.main}>
          <div className={styles.left}>
            <input
              type="checkbox"
              className={styles.selector}
              checked={selected}
              onChange={() => onSelect(todo.id)}
              onClick={e => e.stopPropagation()}
            />
            <button
              className={`${styles.check} ${todo.completed ? styles.checked : ''}`}
              onClick={() => onToggle(todo.id, !todo.completed)}
              aria-label="Toggle complete"
            >
              {todo.completed && (
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4L3.5 6.5L9 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
            <div className={styles.content}>
              <span className={styles.title}>{todo.title}</span>
              {todo.description && <span className={styles.desc}>{todo.description}</span>}
              <div className={styles.meta}>
                <span className={`${styles.priority} ${styles[todo.priority]}`}>
                  {PRIORITY_ICONS[todo.priority]} {todo.priority}
                </span>
                {todo.due_date && (
                  <span className={`${styles.due} ${overdue ? styles.overdue : ''}`}>
                    {overdue ? '⚠ ' : ''}{formatDate(todo.due_date)}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className={styles.actions}>
            <button className={styles.editBtn} onClick={() => setEditing(true)} title="Edit">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
            </button>
            <button
              className={styles.deleteBtn}
              onClick={handleDelete}
              disabled={deleting}
              title="Delete"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
              </svg>
            </button>
          </div>
        </div>
      ) : (
        <div className={styles.editWrap}>
          <p className={styles.editLabel}>Editing task</p>
          <TodoForm initial={todo} onSubmit={handleUpdate} onCancel={() => setEditing(false)} />
        </div>
      )}
    </div>
  )
}
