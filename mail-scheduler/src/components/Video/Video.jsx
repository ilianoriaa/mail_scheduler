import styles from './Video.module.css'

export default function HowToUse() {
  return (
    <section className={styles.htu} id="guide">
      <h2 className={styles['htu-title']}>How to use / Guide</h2>
      <div className={styles['htu-body']}>
        <div className={styles['htu-video-wrapper']}>
          <div className={styles['htu-video-placeholder']}>
            <svg className={styles['htu-play-icon']} viewBox="0 0 48 48" fill="none">
              <circle cx="24" cy="24" r="23" stroke="currentColor" strokeWidth="2"/>
              <path d="M19 16l14 8-14 8V16z" fill="currentColor"/>
            </svg>
            <span>Video preview</span>
          </div>
        </div>
      </div>
    </section>
  )
}