import React from 'react'
import Card from './common/Card'
import styles from './OrderCard.module.css'

const OrderCard = React.memo(function OrderCard({ order, onAction }) {
  return (
    <Card className={styles.cardInner}>
      <div className={styles.top}>
        <div>
          <div className={styles.orderTitle}>Order #{order.id}</div>
          <div className={styles.orderCustomer}>{order.customer}</div>
        </div>
        <div className={styles.orderTotal}>₹{order.total}</div>
      </div>
      <div className={styles.items}>{order.items?.map(i => i.name).join(', ')}</div>
      <div className={styles.actions}>
        <button onClick={() => onAction?.('accept', order)} className={styles.accept}>Accept</button>
        <button onClick={() => onAction?.('reject', order)} className={styles.reject}>Reject</button>
      </div>
    </Card>
  )
})

export default OrderCard
