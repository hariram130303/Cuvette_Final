import React from 'react'
import { Link } from 'react-router-dom'
import Sidebar from './Sidebar'
import styles from './Layout.module.css'

export default function Layout({ children }) {
  return (
    <div className={styles.appWrap}>
      <Sidebar />
      <div className={styles.contentWrap}>
        <header className={styles.header}>
          <div className={styles.headerInner}>
            <div className={styles.searchWrap}>
              <input className={styles.search} placeholder="Search" aria-label="Search" />
            </div>
            <div className={styles.actions}>
              <Link to="/dashboard" className={styles.brand}>
                <img src="/src/assets/react.svg" alt="logo" className={styles.logo} />
                <span className={styles.title}>Cafe Admin</span>
              </Link>
            </div>
          </div>
        </header>

        <main className={styles.mainCard}>
          <div className={styles.innerCard}>
            {children}
          </div>
        </main>

        <footer className={styles.footer}>
          © {new Date().getFullYear()} Cafe Admin
        </footer>
      </div>
    </div>
  )
}
