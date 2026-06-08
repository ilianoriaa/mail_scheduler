import { useState } from 'react'
import styles from './FAQ.module.css'

const faqData = [
  { q: 'What is email warm-up?',    a: 'Email warm-up is the process of gradually increasing sending volume to build sender reputation.' },
  { q: 'Why is warm-up important?', a: 'It helps your emails land in inbox instead of spam.' },
  { q: 'How long does warm-up take?', a: 'Usually 2–4 weeks depending on your setup.' },
  { q: 'Can I send cold emails?',   a: 'Yes, but you should scale volume carefully.' },
  { q: 'Does it work with Gmail?',  a: 'Yes, supports Gmail, Outlook and SMTP providers.' },
  { q: 'Is it safe?',               a: 'Yes, behavior mimics real human sending patterns.' },
  { q: 'What if I stop?',           a: 'Your reputation may decrease over time.' },
]

const ARROWS = [
  { id: 1, d: 'M 0 70 Q 0 80 100 62', delay: 0    },
  { id: 2, d: 'M 0 70 Q 45 70 100 50', delay: 1.5  }, 
  { id: 3, d: 'M 0 70 Q 42 10 100 38', delay: 3.0  },
  { id: 4, d: 'M 0 70 Q 38 48 100 22', delay: 0.8  },
  { id: 5, d: 'M 0 70 Q 35 35 100 8',  delay: 2.2  },
  { id: 6, d: 'M 0 70 Q 50 88 100 75', delay: 3.8  },
  { id: 7, d: 'M 0 70 Q 48 92 100 88', delay: 4.5  },
]

export default function FAQ() {
  const [active, setActive] = useState(null)

  return (
    <section className={styles['faq-section']} id="faq">
      <img src="/src/assets/globe.png" alt="" className={styles['faq-globe']} />

      <svg
        className={styles['faq-arrows-svg']}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <marker
            id="arrowhead"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="auto"
            markerUnits="strokeWidth"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill="rgba(141,38,69,0.9)"/>
          </marker>
        </defs>

        {ARROWS.map(a => (
          <path
            key={a.id}
            d={a.d}
            fill="none"
            stroke="rgba(141,38,69,0.7)"
            strokeWidth="0.35"
            markerEnd="url(#arrowhead)"
            strokeDasharray="200"
            strokeDashoffset="200"
          >
            {}
            <animate
              attributeName="stroke-dashoffset"
              from="200"
              to="0"
              dur="6.0s"
              begin={`${a.delay}s`}
              repeatCount="indefinite"
              calcMode="linear"
            />
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;0.04;0.88;1"
              dur="6.0s"
              begin={`${a.delay}s`}
              repeatCount="indefinite"
            />
          </path>
        ))}
      </svg>

      <div className={styles['faq-header']}>
        <span className={styles['faq-tag']}>FAQ</span>
        <h2 className={styles['faq-title']}>STILL HAVE QUESTIONS?</h2>
      </div>

      <ul className={styles['faq-container']}>
        {faqData.map((item, i) => (
          <li
            key={i}
            className={`${styles['faq-item']} ${active === i ? styles.active : ''}`}
            onClick={() => setActive(active === i ? null : i)}
          >
            <h3>
              <button 
                className={styles['faq-question']}
                aria-expanded={active === i}
                onClick={(e) => e.preventDefault()}
              >
                {item.q}
              </button>
            </h3>
            <p className={styles['faq-answer']}>{item.a}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}