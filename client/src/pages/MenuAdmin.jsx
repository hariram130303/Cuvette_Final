import React, { useState } from 'react'
import MenuGrid from '../components/MenuGrid'
import styles from './MenuAdmin.module.css'

export default function MenuAdmin() {
  const [items, setItems] = useState([])

  const addItem = (it) => setItems(s=>[...s, {...it, id:Date.now()}])

  return (
    <div className={styles.page}>
      <h2 className={styles.heading}>Menu Admin</h2>
      <div className={styles.formWrap}>
        <form onSubmit={(e)=>{e.preventDefault(); const f=new FormData(e.target); addItem({name:f.get('name'), price: f.get('price'), category: f.get('category')}); e.target.reset();}} className={styles.formGrid}>
          <input name="name" placeholder="Name" className={styles.input} required />
          <input name="price" placeholder="Price" className={styles.input} required />
          <input name="category" placeholder="Category" className={styles.input} required />
          <button className={styles.btnAdd}>Add item</button>
        </form>
      </div>
      <MenuGrid items={items} onAdd={(it)=>console.log('add',it)} />
    </div>
  )
}
