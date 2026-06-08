import { useState } from 'react'
import styles from './Reviews.module.css'

const reviews = [
  {
    name: 'Alex M.',
    role: 'Email Marketer · SaaS Startup',
    text: 'Went from 40% inbox rate to 96% in three weeks. The increasing pattern did exactly what it promised. Best warm-up tool we have used.',
    rating: 5,
    avatar: 'AM'
  },
  {
    name: 'Sarah K.',
    role: 'Growth Lead · E-commerce',
    text: 'SendGrid ESP integration warmed our dedicated IP pool in under a month. 50K emails a week, zero spam issues. Absolutely recommend.',
    rating: 5,
    avatar: 'SK'
  },
  {
    name: 'Mike R.',
    role: 'Cold Outreach · Lead Gen Agency',
    text: 'We were burning through Gmail accounts. Noisy pattern changed everything — deliverability above 95% consistently. Game changer.',
    rating: 5,
    avatar: 'MR'
  },
  {
    name: 'Diana L.',
    role: 'Marketing Director · B2B Platform',
    text: 'Setup took literally 2 minutes. Connected Outlook via IMAP and warm-up started immediately. Incredible tool, saves us hours every week.',
    rating: 5,
    avatar: 'DL'
  },
  {
    name: 'Tom W.',
    role: 'Founder · Newsletter Co.',
    text: 'Finally stopped worrying about deliverability. Mail Scheduler handles everything automatically. My open rates doubled in the first month.',
    rating: 5,
    avatar: 'TW'
  },
  {
    name: 'Julia P.',
    role: 'DevOps Engineer · Tech Agency',
    text: 'API integration was seamless. Plugged it into our pipeline and warm-up runs in the background. No manual work at all. Perfect.',
    rating: 5,
    avatar: 'JP'
  },
  {
    name: 'Chris B.',
    role: 'Sales Manager · Enterprise SaaS',
    text: 'Blacklist monitoring caught an issue before it became a problem. Support team responded in minutes. Worth every single penny.',
    rating: 5,
    avatar: 'CB'
  },
  {
    name: 'Anna S.',
    role: 'CRM Specialist · Retail Brand',
    text: 'Switched from a competitor and the difference is night and day. Inbox placement went from 70% to 98% in just 3 weeks.',
    rating: 5,
    avatar: 'AS'
  },
]

// Цветовая палитра для аватаров
const PALETTE = ['#8D2645', '#4A6741', '#2A5A72', '#6D3A8A', '#C4451A', '#1A6B5A']

// Генератор цветов на основе имени
const getAvatarColor = (name) => {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  const index = Math.abs(hash) % PALETTE.length
  return PALETTE[index]
}

export default function Reviews() {
  const [activeCard, setActiveCard] = useState(null)

  const handleClose = () => {
    setActiveCard(null)
  }

  return (
    <section className={styles.reviews} id="reviews">
      <div className={styles['reviews-header']}>
        <span className={styles['reviews-tag']}>REVIEWS</span>
        <h2 className={styles['reviews-title']}>What our users<br/>are saying</h2>
      </div>

      <div className={styles['reviews-viewport']}>
       <div className={`${styles['reviews-track']} ${activeCard ? styles.paused : ''}`}>
  {[...reviews, ...reviews, ...reviews].map((r, i) => (
    <div
      key={i}
      className={styles['review-card']}
      onClick={() => setActiveCard(r)}
    >
      <div className={styles['review-avatar-wrap']}>
        <div 
          className={styles['review-avatar']} 
          style={{ background: getAvatarColor(r.name) }}
        >
          {r.avatar}
        </div>
      </div>
      <div className={styles['review-body']}>
        <div className={styles['review-top']}>
          <h3 className={styles['review-name']}>{r.name}</h3>
          <div className={styles['review-stars']}>{'★'.repeat(r.rating)}</div>
        </div>
        <span className={styles['review-role']}>{r.role}</span>
        <p className={styles['review-text']}>"{r.text}"</p>
      </div>
    </div>
  ))}
</div>

        <div className={styles['reviews-fade-left']} />
        <div className={styles['reviews-fade-right']} />
      </div>

      {activeCard && (
        <div
          className={styles['review-overlay']}
          onClick={handleClose}
        >
          <div 
            className={styles['review-big-card']}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              className={styles['review-close-btn']}
              onClick={handleClose}
              aria-label="Close review"
            >
              ×
            </button>
            <div className={styles['review-big-avatar-wrap']}>
              <div
                className={styles['review-big-avatar']}
                style={{ background: getAvatarColor(activeCard.name) }}
              >
                {activeCard.avatar}
              </div>
            </div>
            <div className={styles['review-big-body']}>
              <div className={styles['review-big-top']}>
                <h3 className={styles['review-big-name']}>{activeCard.name}</h3>
                <div className={styles['review-big-stars']}>
                  {'★'.repeat(activeCard.rating)}
                </div>
              </div>
              <span className={styles['review-big-role']}>{activeCard.role}</span>
              <p className={styles['review-big-text']}>"{activeCard.text}"</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}