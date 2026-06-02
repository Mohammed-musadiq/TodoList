import styles from './StatsBar.module.css'

export default function StatsBar({ stats }) {
  if (!stats) return null
  const { total, completed, pending, by_priority } = stats
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0

  return (
    <div className={styles.bar}>
      <div className={styles.progress}>
        <div className={styles.progressInner} style={{ width: `${pct}%` }} />
      </div>
      <div className={styles.counts}>
        <span className={styles.stat}><em>{total}</em> total</span>
        <span className={styles.dot} />
        <span className={styles.stat}><em className={styles.green}>{completed}</em> done</span>
        <span className={styles.dot} />
        <span className={styles.stat}><em>{pending}</em> pending</span>
        <span className={styles.sep} />
        <span className={styles.priority + ' ' + styles.low}>{by_priority.low} low</span>
        <span className={styles.priority + ' ' + styles.medium}>{by_priority.medium} med</span>
        <span className={styles.priority + ' ' + styles.high}>{by_priority.high} high</span>
        <span className={styles.pct}>{pct}%</span>
      </div>
    </div>
  )
}
