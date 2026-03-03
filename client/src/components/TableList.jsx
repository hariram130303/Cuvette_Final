import React from 'react'
import Card from './common/Card'
import styles from './TableList.module.css'

export default React.memo(function TableList({ tables = [], onSelect }) {
  return (
    <div className={styles.grid}>
      {tables.map(t => (
        <Card key={t.id} className={styles.row}>
          <div>
            <div className={styles.tableTitle}>Table {t.number}</div>
            <div className={styles.tableSub}>Seats: {t.seats}</div>
          </div>
          <button onClick={() => onSelect?.(t)} className={styles.openBtn}>Open</button>
        </Card>
      ))}
    </div>
  )
})
