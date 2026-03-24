import { useRef, useState } from 'react'
import './Reviews.css'

const reviews = [
  {
    name: 'Alex M.',
    role: 'Email Marketer · SaaS Startup',
    text: 'Went from 40% inbox rate to 96% in three weeks. The increasing pattern did exactly what it promised. Best warm-up tool we have used.',
    rating: 5,
    avatar: 'AM',
    color: '#8D2645'
  },
  {
    name: 'Sarah K.',
    role: 'Growth Lead · E-commerce',
    text: 'SendGrid ESP integration warmed our dedicated IP pool in under a month. 50K emails a week, zero spam issues. Absolutely recommend.',
    rating: 5,
    avatar: 'SK',
    color: '#4A6741'
  },
  {
    name: 'Mike R.',
    role: 'Cold Outreach · Lead Gen Agency',
    text: 'We were burning through Gmail accounts. Noisy pattern changed everything — deliverability above 95% consistently. Game changer.',
    rating: 5,
    avatar: 'MR',
    color: '#2A5A72'
  },
  {
    name: 'Diana L.',
    role: 'Marketing Director · B2B Platform',
    text: 'Setup took literally 2 minutes. Connected Outlook via IMAP and warm-up started immediately. Incredible tool, saves us hours every week.',
    rating: 5,
    avatar: 'DL',
    color: '#6D3A8A'
  },
  {
    name: 'Tom W.',
    role: 'Founder · Newsletter Co.',
    text: 'Finally stopped worrying about deliverability. Mail Scheduler handles everything automatically. My open rates doubled in the first month.',
    rating: 5,
    avatar: 'TW',
    color: '#C4451A'
  },
  {
    name: 'Julia P.',
    role: 'DevOps Engineer · Tech Agency',
    text: 'API integration was seamless. Plugged it into our pipeline and warm-up runs in the background. No manual work at all. Perfect.',
    rating: 5,
    avatar: 'JP',
    color: '#1A6B5A'
  },
  {
    name: 'Chris B.',
    role: 'Sales Manager · Enterprise SaaS',
    text: 'Blacklist monitoring caught an issue before it became a problem. Support team responded in minutes. Worth every single penny.',
    rating: 5,
    avatar: 'CB',
    color: '#8D2645'
  },
  {
    name: 'Anna S.',
    role: 'CRM Specialist · Retail Brand',
    text: 'Switched from a competitor and the difference is night and day. Inbox placement went from 70% to 98% in just 3 weeks.',
    rating: 5,
    avatar: 'AS',
    color: '#2A5A72'
  },
]

export default function Reviews() {
  const [paused, setPaused]         = useState(false)
  const [activeCard, setActiveCard] = useState(null)
  const leaveTimer = useRef(null)

  const handleCardEnter = (review) => {

    clearTimeout(leaveTimer.current)
    setPaused(true)
    setActiveCard(review)
  }

  const handleLeave = () => {
  leaveTimer.current = setTimeout(() => {
    setPaused(false)
    setActiveCard(null)
  }, 100)
}

const handleOverlayEnter = () => {
  clearTimeout(leaveTimer.current)
}

const handleOverlayLeave = () => {
  clearTimeout(leaveTimer.current)
  setPaused(false)
  setActiveCard(null)
}

  return (
    <section className="reviews" id="reviews">

      <div className="reviews-header">
        <span className="reviews-tag">REVIEWS</span>
        <h2 className="reviews-title">What our users<br/>are saying</h2>
      </div>

      <div className="reviews-viewport">
        <div className={`reviews-track ${paused ? 'paused' : ''}`}>
          {[...reviews, ...reviews].map((r, i) => (
            <div
              key={i}
              className={`review-card ${activeCard?.name === r.name ? 'hidden' : ''}`}
              onMouseEnter={() => handleCardEnter(r)}
              onMouseLeave={handleLeave}
            >
              <div className="review-avatar-wrap">
                <div className="review-avatar" style={{ background: r.color }}>
                  {r.avatar}
                </div>
              </div>
              <div className="review-body">
                <div className="review-top">
                  <span className="review-name">{r.name}</span>
                  <div className="review-stars">{'★'.repeat(r.rating)}</div>
                </div>
                <span className="review-role">{r.role}</span>
                <p className="review-text">"{r.text}"</p>
              </div>
            </div>
          ))}
        </div>

        <div className="reviews-fade-left" />
        <div className="reviews-fade-right" />
      </div>

      {activeCard && (
        <div
          className="review-overlay"
          onMouseEnter={handleOverlayEnter}
          onMouseLeave={handleOverlayLeave}
        >
          <div className="review-big-card">
            <div className="review-big-avatar-wrap">
              <div
                className="review-big-avatar"
                style={{ background: activeCard.color }}
              >
                {activeCard.avatar}
              </div>
            </div>
            <div className="review-big-body">
              <div className="review-big-top">
                <span className="review-big-name">{activeCard.name}</span>
                <div className="review-big-stars">
                  {'★'.repeat(activeCard.rating)}
                </div>
              </div>
              <span className="review-big-role">{activeCard.role}</span>
              <p className="review-big-text">"{activeCard.text}"</p>
            </div>
          </div>
        </div>
      )}

    </section>
  )
}