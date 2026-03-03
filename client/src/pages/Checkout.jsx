import React from 'react'
import Card from '../components/common/Card'
import styles from './Checkout.module.css'

export default function Checkout() {
  return (
    <div className={styles.wrap}>
      <Card>
        <h2 className={styles.title}>Checkout</h2>
        <p className={styles.desc}>This is a placeholder checkout UI. Integrate payments and order submission in backend.</p>
        <div className={styles.actions}>
          <button className={styles.pay}>Pay</button>
          <button className={styles.cancel}>Cancel</button>
        </div>
      </Card>
    </div>
  )
}
