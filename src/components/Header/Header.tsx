import { useState } from 'react'

import styles from './header.module.css'

export default function Header() {
  return (
    <header className={styles.root}>
        <h1>Welcome to my site</h1>

        <nav></nav>
    </header>
  )
}