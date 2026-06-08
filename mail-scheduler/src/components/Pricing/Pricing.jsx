import { useState } from 'react'
import styles from './Pricing.module.css'

const types = ['Normal', 'ESP', 'IMAP']

const packages = [
  {
    volume: 1000,
    prices: { Normal: '$9', ESP: '$12', IMAP: '$7' },
    features: {
      Normal: [
        'Up to 1,000 warm-up emails / 30 days',
        'Basic inbox placement monitoring',
        'SPF & DKIM validation',
        'Deliverability report',
        'Email support',
      ],
      ESP: [
        'Up to 1,000 warm-up emails / 30 days',
        'SendGrid / Mailgun / SES support',
        'IP pool warm-up',
        'API key integration',
        'Email support',
      ],
      IMAP: [
        'Up to 1,000 warm-up emails / 30 days',
        'Gmail, Outlook, Yahoo, iCloud',
        'App password setup guide',
        'Inbox placement tracking',
        'Email support',
      ],
    }
  },
  {
    volume: 2000,
    popular: true,
    prices: { Normal: '$19', ESP: '$24', IMAP: '$16' },
    features: {
      Normal: [
        'Up to 2,000 warm-up emails / 30 days',
        'Real-time inbox placement tracking',
        'SPF, DKIM & DMARC validation',
        'Advanced deliverability reports',
        'Blacklist monitoring',
        'Priority support',
      ],
      ESP: [
        'Up to 2,000 warm-up emails / 30 days',
        'All major ESP providers',
        'Dedicated IP pool warm-up',
        'Custom IP pool name',
        'Reputation score tracking',
        'Priority support',
      ],
      IMAP: [
        'Up to 2,000 warm-up emails / 30 days',
        'Gmail, Outlook, Yahoo, iCloud, Yandex, Mail.ru',
        'Auto reply & engagement',
        'Spam folder recovery',
        'Blacklist monitoring',
        'Priority support',
      ],
    }
  },
  {
    volume: 5000,
    prices: { Normal: '$39', ESP: '$49', IMAP: '$34' },
    features: {
      Normal: [
        'Up to 5,000 warm-up emails / 30 days',
        'Full inbox placement analytics',
        'DNS health checks',
        'Reputation score tracking',
        'Blacklist monitoring 70+ lists',
        'Dedicated support',
      ],
      ESP: [
        'Up to 5,000 warm-up emails / 30 days',
        'Multi-provider ESP support',
        'IP rotation & warm-up',
        'Full API access',
        'Webhook notifications',
        'Dedicated support',
      ],
      IMAP: [
        'Up to 5,000 warm-up emails / 30 days',
        'All IMAP providers supported',
        'Smart engagement simulation',
        'Full DNS monitoring',
        'Advanced spam recovery',
        'Dedicated support',
      ],
    }
  },
  {
    volume: 10000,
    prices: { Normal: '$69', ESP: '$89', IMAP: '$59' },
    features: {
      Normal: [
        'Up to 10,000 warm-up emails / 30 days',
        'Enterprise deliverability suite',
        'Custom warm-up schedule',
        'Full DNS & reputation monitoring',
        'API access included',
        '24/7 priority support',
      ],
      ESP: [
        'Up to 10,000 warm-up emails / 30 days',
        'Unlimited ESP integrations',
        'Enterprise IP warm-up',
        'Custom sending patterns',
        'Full API & webhook access',
        '24/7 priority support',
      ],
      IMAP: [
        'Up to 10,000 warm-up emails / 30 days',
        'Unlimited IMAP accounts',
        'AI-driven engagement',
        'Enterprise reputation suite',
        'Custom schedule & patterns',
        '24/7 priority support',
      ],
    }
  },
]

const charts = {
  Normal: {
    increasing: {
      1000:  'M 20 88 C 80 80, 160 65, 240 48 C 320 31, 380 18, 430 10',
      2000:  'M 20 88 C 70 78, 150 60, 230 40 C 310 20, 380 10, 430 5',
      5000:  'M 20 88 C 60 75, 130 55, 210 32 C 290 12, 370 5, 430 2',
      10000: 'M 20 90 C 50 72, 120 48, 200 25 C 280 8, 365 2, 430 1',
    },
    noisy: {
      1000:  'M 20 65 L 65 45 L 110 70 L 155 42 L 200 68 L 245 38 L 290 62 L 335 40 L 380 58 L 430 35',
      2000:  'M 20 68 L 65 38 L 110 65 L 155 30 L 200 60 L 245 25 L 290 55 L 335 22 L 380 50 L 430 18',
      5000:  'M 20 72 L 65 30 L 110 58 L 155 18 L 200 50 L 245 12 L 290 45 L 335 10 L 380 40 L 430 8',
      10000: 'M 20 75 L 65 22 L 110 52 L 155 10 L 200 42 L 245 5  L 290 38 L 335 5  L 380 32 L 430 3',
    }
  },
  ESP: {
    increasing: {
      1000:  'M 20 88 C 100 82, 180 70, 260 52 C 340 34, 400 20, 430 12',
      2000:  'M 20 88 C 90 80, 170 65, 250 44 C 330 23, 395 12, 430 6',
      5000:  'M 20 88 C 80 74, 155 55, 235 33 C 315 12, 385 4, 430 2',
      10000: 'M 20 90 C 70 70, 145 46, 225 22 C 305 5, 380 1, 430 1',
    },
    noisy: {
      1000:  'M 20 60 L 60 80 L 100 50 L 140 75 L 180 45 L 220 70 L 260 42 L 300 68 L 340 38 L 390 55 L 430 30',
      2000:  'M 20 55 L 60 78 L 100 40 L 140 68 L 180 32 L 220 62 L 260 28 L 300 58 L 340 22 L 390 48 L 430 18',
      5000:  'M 20 58 L 60 72 L 100 32 L 140 60 L 180 20 L 220 52 L 260 15 L 300 48 L 340 12 L 390 40 L 430 8',
      10000: 'M 20 62 L 60 68 L 100 25 L 140 55 L 180 12 L 220 45 L 260 8  L 300 40 L 340 6  L 390 32 L 430 4',
    }
  },
  IMAP: {
    increasing: {
      1000:  'M 20 88 C 90 84, 165 74, 240 58 C 315 42, 385 25, 430 15',
      2000:  'M 20 88 C 85 82, 160 70, 235 52 C 310 34, 382 18, 430 9',
      5000:  'M 20 88 C 75 78, 148 62, 225 42 C 302 22, 378 8, 430 3',
      10000: 'M 20 90 C 65 76, 140 56, 218 34 C 296 12, 374 3, 430 1',
    },
    noisy: {
      1000:  'M 20 55 L 55 72 L 90 48 L 125 78 L 160 44 L 195 74 L 230 40 L 265 70 L 300 38 L 345 62 L 390 35 L 430 52',
      2000:  'M 20 50 L 55 70 L 90 35 L 125 68 L 160 28 L 195 65 L 230 22 L 265 60 L 300 18 L 345 55 L 390 15 L 430 45',
      5000:  'M 20 52 L 55 65 L 90 25 L 125 58 L 160 15 L 195 52 L 230 10 L 265 48 L 300 8  L 345 45 L 390 8  L 430 38',
      10000: 'M 20 55 L 55 60 L 90 18 L 125 52 L 160 8  L 195 45 L 230 5  L 265 40 L 300 3  L 345 38 L 390 4  L 430 30',
    }
  }
}

export default function Pricing() {
  const [activeType, setActiveType]       = useState('Normal')
  const [activeVolume, setActiveVolume]   = useState(1000)
  const [activePattern, setActivePattern] = useState('increasing')

  const pkg = packages.find(p => p.volume === activeVolume)
  const price = pkg.prices[activeType]
  const features = pkg.features[activeType]
  const chartPath = charts[activeType][activePattern][activeVolume]
  const chartKey = `${activeType}-${activePattern}-${activeVolume}`

  return (
    <section className={styles.pricing} id="pricing">
      <div className={styles['pricing-hero']}>
        {}
        <h2 className={styles['pricing-big-title']}>Pricing</h2>
      </div>

      <div className={styles['pricing-types']}>
        {types.map(t => (
          <button
            key={t}
            className={`${styles['pricing-type-btn']} ${activeType === t ? styles.active : ''}`}
            onClick={() => setActiveType(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className={styles['pricing-volumes']}>
        {packages.map(p => (
          <button
            key={p.volume}
            className={`${styles['pricing-vol-btn']} ${activeVolume === p.volume ? styles.active : ''}`}
            onClick={() => setActiveVolume(p.volume)}
          >
            {p.popular && <span className={styles['pricing-popular']}>Popular</span>}
            <span className={styles['pricing-vol-num']}>{p.volume.toLocaleString()}</span>
            <span className={styles['pricing-vol-label']}>emails/mo</span>
          </button>
        ))}
      </div>

      <div className={styles['pricing-card']}>
        <div className={styles['pricing-left']}>
          <div className={styles['pricing-price']}>
            <span className={styles['pricing-amount']}>{price}</span>
            <span className={styles['pricing-period']}>/mo</span>
          </div>

          <div className={styles['pricing-features']}>
            <span className={styles['pricing-features-title']}>With this package you get:</span>
            <ul>
              {features.map(f => (
                <li key={f}>
                  <span className={styles['pricing-check']}>✓</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <button className={styles['pricing-cta']}>Get started →</button>
        </div>

        <div className={styles['pricing-right']}>
          <span className={styles['pricing-pattern-label']}>Sending pattern</span>
          <div className={styles['pricing-patterns']}>
            {['increasing', 'noisy'].map(pat => (
              <button
                key={pat}
                className={`${styles['pricing-pattern-btn']} ${activePattern === pat ? styles.active : ''}`}
                onClick={() => setActivePattern(pat)}
              >
                <span className={styles['pricing-pattern-dot']}></span>
                {pat}
                <span className={styles['pricing-pattern-meta']}>
                  {pat === 'increasing' ? '↗ gradual' : '〜 random'}
                </span>
              </button>
            ))}
          </div>

          <div className={styles['pricing-chart']}>
            <span className={styles['pricing-chart-label']}>Email volume over 30 days</span>
            <svg key={chartKey} className={styles['pricing-chart-svg']} viewBox="0 0 450 100" fill="none">
              <defs>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(141,38,69,0.4)"/>
                  <stop offset="100%" stopColor="rgba(141,38,69,0)"/>
                </linearGradient>
              </defs>
              {[20, 40, 60, 80].map(y => (
                <line key={y} x1="20" y1={y} x2="430" y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
              ))}
              <path
                d={chartPath}
                fill="none"
                stroke="rgba(141,38,69,0.3)"
                strokeWidth="20"
                strokeLinecap="round"
                opacity="0.5"
              />
              <path
                className={styles['chart-line']}
                d={chartPath}
                fill="none"
                stroke="#8D2645"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <div className={styles['pricing-chart-footer']}>
              <span>Day 1</span>
              <span>Day 15</span>
              <span>Day 30</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}