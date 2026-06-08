import { useState, useRef } from 'react'
import styles from './HowItWorks.module.css'

const steps = [
  { 
    num: '01', 
    title: 'Connect your mailbox', 
    desc: 'Add Gmail, Outlook, Yahoo via IMAP or connect through SendGrid, Mailgun with your API key. Setup in under 2 minutes.' 
  },
  { 
    num: '02', 
    title: 'Choose your pattern', 
    desc: 'Pick increasing or noisy schedule. Set your target volume — 1K, 2K, 5K or 10K emails over 30 days.' 
  },
  { 
    num: '03', 
    title: 'Reputation grows', 
    desc: 'We send and engage with warm-up emails daily. ISPs learn to trust your domain. You land in inbox.' 
  }
]

export default function HowItWorks() {
  const [activeIdx, setActiveIdx] = useState(0)
  const containerRef = useRef(null)

  const handleScroll = () => {
    const container = containerRef.current
    if (!container) return

    const width = container.offsetWidth
    const scrollLeft = container.scrollLeft
    
    const idx = Math.round(scrollLeft / (width * 0.8)) 
    if (idx !== activeIdx && idx >= 0 && idx < steps.length) {
      setActiveIdx(idx)
    }
  }

  const scrollToCard = (idx) => {
    const container = containerRef.current
    if (!container) return
    const cardEl = container.children[idx]
    if (cardEl) {
      cardEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
      setActiveIdx(idx)
    }
  }

  return (
    <section className={styles.hiw} id="how-it-works">
      <h2 className={styles['hiw-title']}>How it works</h2>
      <div className={styles['hiw-body']}>
        <div 
          className={styles['hiw-cards']} 
          ref={containerRef}
          onScroll={handleScroll}
        >
          {steps.map((step) => (
            <div className={styles['hiw-card']} key={step.num}>
              <span className={styles['hiw-num']}>{step.num}</span>
              <h3 className={styles['hiw-card-title']}>{step.title}</h3>
              <p className={styles['hiw-card-desc']}>{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Точки-индикаторы */}
        <div className={styles['hiw-dots']}>
          {steps.map((_, i) => (
            <button
              key={i}
              className={`${styles['hiw-dot']} ${activeIdx === i ? styles.active : ''}`}
              onClick={() => scrollToCard(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}