import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <a className={styles['navbar-logo']} href="#">MAIL SCHEDULER</a>
      <button className={styles['navbar-login']}>Login</button>
    </nav>
  )
}