import React from 'react'
import AnalyticsCards from '../components/AnalyticsCards'
import MenuGrid from '../components/MenuGrid'
import OrderCard from '../components/OrderCard'
import styles from './Dashboard.module.css'

export default function Dashboard() {
  const stats = [{title:'Sales', value:'₹12,340'}, {title:'Orders', value: 124}, {title:'Active Tables', value: 8}, {title:'Menu Items', value: 42}]
  const menu = [{id:1,name:'Espresso',price:120,category:'Coffee'},{id:2,name:'Cappuccino',price:150,category:'Coffee'}]
  const orders = [{id:101,customer:'Walk-in',total:270, items:[{name:'Espresso'},{name:'Cookie'}]}]

  return (
    <div className={styles.page}>
      <AnalyticsCards stats={stats} />
      <div className={styles.gridMain}>
        <div className={styles.left}>
          <MenuGrid items={menu} onAdd={(it)=>console.log('add',it)} />
        </div>
        <div className={styles.right}>
          {orders.map(o => <OrderCard key={o.id} order={o} onAction={(act)=>console.log(act)} />)}
        </div>
      </div>
    </div>
  )
}
