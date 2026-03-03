import React from 'react'
import TableList from '../components/TableList'
import styles from './Tables.module.css'

export default function Tables() {
  const tables = [{id:1,number:1,seats:4},{id:2,number:2,seats:2}]
  return (
    <div className={styles.page}>
      <h2 className={styles.heading}>Tables</h2>
      <TableList tables={tables} onSelect={(t)=>console.log('select',t)} />
    </div>
  )
}
