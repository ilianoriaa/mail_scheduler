import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles['footer-logo']}>MAIL SCHEDULER</span>
      <span className={styles['footer-copy']}>
        © {new Date().getFullYear()} Mail Scheduler. All rights reserved.
      </span>
    </footer>
  )
}