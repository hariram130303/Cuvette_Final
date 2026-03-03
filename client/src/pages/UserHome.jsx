import React from 'react'
import MenuGrid from '../components/MenuGrid'
import styles from './UserHome.module.css'

export default function UserHome() {
  const menu = [{id:1,name:'Latte',price:140,category:'Coffee'}]
  return (
    <div className={styles.page}>
      <h2 className={styles.heading}>Welcome</h2>
      <MenuGrid items={menu} onAdd={(it)=>console.log('add to cart', it)} />
    </div>
  )
}
