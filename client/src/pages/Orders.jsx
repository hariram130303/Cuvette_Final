import React from 'react'
import OrderCard from '../components/OrderCard'
import styles from './Orders.module.css'

export default function Orders() {
  const orders = [{id:1,customer:'Alice',total:320, items:[{name:'Sandwich'}]}]
  return (
    <div className={styles.page}>
      <h2 className={styles.heading}>Orders</h2>
      <div className={styles.list}>
        {orders.map(o => <OrderCard key={o.id} order={o} onAction={(a,o)=>console.log(a,o)} />)}
      </div>
    </div>
  )
}
