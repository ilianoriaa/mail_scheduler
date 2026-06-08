import { useEffect, useRef } from 'react'
import styles from './Mails.module.css'

const providers = [
  {
    name: 'Gmail',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M2 6a2 2 0 012-2h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" fill="white" fillOpacity="0.1" stroke="white" strokeWidth="1"/>
        <path d="M2 6l10 7 10-7" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    color: '#EA4335'
  },
  {
    name: 'Outlook',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="2" y="4" width="13" height="16" rx="2" fill="white" fillOpacity="0.15" stroke="white" strokeWidth="1"/>
        <rect x="9" y="8" width="13" height="12" rx="2" fill="white" fillOpacity="0.1" stroke="white" strokeWidth="1"/>
        <circle cx="8" cy="12" r="3" fill="white" fillOpacity="0.9"/>
      </svg>
    ),
    color: '#0078D4'
  },
  {
    name: 'iCloud',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M6.5 19a4.5 4.5 0 01-.5-9 5 5 0 019.5-1.5A4 4 0 0118 17" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M12 13v6m0 0l-2.5-2.5M12 19l2.5-2.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    color: '#3693F3'
  },
  {
    name: 'Sendgrid',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M3 5l5 7-5 7h3l3.5-5 3.5 5h3l-5-7 5-7h-3L9 10.5 5.5 5H3z" fill="white" fillOpacity="0.9"/>
      </svg>
    ),
    color: '#1A82E2'
  },
  {
    name: 'Yahoo',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M3 5l6 8v6h2v-6l6-8h-2.5L12 10 9.5 5H3z" fill="white" fillOpacity="0.9"/>
        <circle cx="17" cy="17" r="2.5" stroke="white" strokeWidth="1.5"/>
      </svg>
    ),
    color: '#6001D2'
  },
  {
    name: 'Mailgun',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="1.5" fill="white" fillOpacity="0.1"/>
        <path d="M12 8a4 4 0 100 8 4 4 0 000-8z" stroke="white" strokeWidth="1.5"/>
        <path d="M16 12h4" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    color: '#F1483C'
  },
]

export default function Providers() {
  const sectionRef = useRef(null)
  const pathRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && pathRef.current) {
          const length = pathRef.current.getTotalLength()
          pathRef.current.style.strokeDasharray = String(length)
          pathRef.current.style.strokeDashoffset = String(length)
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              if (pathRef.current) {
                pathRef.current.style.transition = 'stroke-dashoffset 2.5s cubic-bezier(0.4, 0, 0.2, 1)'
                pathRef.current.style.strokeDashoffset = '0'
              }
            })
          })
        }
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className={styles.providers} id="providers" ref={sectionRef}>
      <div className={styles['providers-header']}>
        <span className={styles['providers-tag']}>COMPATIBLE WITH</span>
        <h2 className={styles['providers-title']}>Works with every<br/>inbox you use</h2>
      </div>

      <div className={styles['providers-content']}>
        <svg
          className={styles['providers-ribbon']}
          viewBox="0 0 1200 400"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            ref={pathRef}
            d="M -100 50
               C 0 50, 100 50, 200 120
               C 300 190, 320 300, 450 320
               C 580 340, 620 200, 700 150
               C 780 100, 820 80, 900 120
               C 980 160, 1000 280, 1100 300
               C 1150 310, 1180 290, 1300 250"
            fill="none"
            stroke="rgba(141,38,69,0.2)"
            strokeWidth="52"
            strokeLinecap="round"
          />
        </svg>

        <div className={styles['providers-grid']}>
          {providers.map((p, i) => (
            <div
              className={`${styles['providers-card']} ${i % 2 === 0 ? styles['card-top'] : styles['card-bottom']}`}
              key={p.name}
            >
              <div className={styles['providers-icon']} style={{ background: p.color }}>
                {p.icon}
              </div>
              <span className={styles['providers-name']}>{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}