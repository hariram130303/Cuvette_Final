import React, { useMemo } from 'react'
import Card from './common/Card'
import styles from './MenuGrid.module.css'

export default function MenuGrid({ items = [], onAdd }) {
  const list = useMemo(() => items, [items])

  if (!list || list.length === 0) {
    return <div className={styles.empty}>No menu items found</div>
  }

  return (
    <div className={styles.grid}>
      {list.map((it) => (
        <Card key={it.id} className={styles.cardInner}>
          <div className={styles.itemTop}>
            <img src={it.image || '/src/assets/react.svg'} alt={it.name} className={styles.thumb} />
            <div className={styles.meta}>
              <div className={styles.name}>{it.name}</div>
              <div className={styles.category}>{it.category}</div>
            </div>
          </div>
          <div className={styles.itemBottom}>
            <div className={styles.price}>₹{it.price}</div>
            <button onClick={() => onAdd?.(it)} className={styles.btnPrimary}>Add</button>
          </div>
        </Card>
      ))}
    </div>
  )
}
