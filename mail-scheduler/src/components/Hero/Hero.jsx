import { useEffect, useRef } from 'react'
import styles from './Hero.module.css'

export default function Hero() {
  const h1Ref = useRef(null)
  const h2Ref = useRef(null)
  const h3Ref = useRef(null)

  useEffect(() => {
    const visibleClass = styles['visible']
    const els = [h1Ref.current, h2Ref.current, h3Ref.current]
    setTimeout(() => els[0]?.classList.add(visibleClass), 100)
    setTimeout(() => els[1]?.classList.add(visibleClass), 300)
    setTimeout(() => els[2]?.classList.add(visibleClass), 500)
  }, [])

  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className={styles.hero}>

      {/* Левая часть */}
      <div className={styles['hero-left']}>
        <h1 className={styles['hero-title']}>
          <span className={styles['hw-line']} ref={h1Ref}>STOP</span>
          <span className={styles['hw-line']} ref={h2Ref}>LANDING</span>
          <span className={styles['hw-line']} ref={h3Ref}>IN SPAM</span>
        </h1>
        <p className={styles['hero-desc']}>
          Automatically warm up your domain with natural sending patterns.
          Build sender reputation. Land in inbox.
        </p>
      </div>

      {/* Правая часть */}
      <div className={styles['hero-right']}>
        <img
          src="/src/assets/dash.png"
          alt="Dashboard preview"
          className={styles['hero-dash']}
        />
        <div className={styles['hero-bottom']}>
          <div className={styles['env-wrap']}>
            <img
              src="https://ssl.gstatic.com/ui/v1/icons/mail/rfr/gmail.ico"
              alt="Gmail"
              style={{ width: '100%', height: 'auto' }}
            />
          </div>
          <button className={styles['hero-btn']} onClick={scrollToPricing}>
            View packages
          </button>
        </div>
      </div>

    </section>
  )
}