import React from 'react'
import Card from './common/Card'
import styles from './AnalyticsCards.module.css'

const Stat = React.memo(function Stat({ title, value, sub }) {
  return (
    <Card className={styles.statCard}>
      <div className={styles.statTitle}>{title}</div>
      <div className={styles.statValue}>{value}</div>
      {sub && <div className={styles.statSub}>{sub}</div>}
    </Card>
  )
})

export default function AnalyticsCards({ stats = [] }) {
  return (
    <div className={styles.grid}>
      {stats.map((s) => (
        <Stat key={s.title} {...s} />
      ))}
    </div>
  )
}
