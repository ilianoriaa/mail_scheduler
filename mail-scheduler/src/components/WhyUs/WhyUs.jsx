import styles from './WhyUs.module.css'

const stats = [
  { num: '98%',  label: 'Inbox placement rate' },
  { num: '30d',  label: 'Average warm-up time'  },
  { num: '50K+', label: 'Active mailboxes'       },
]

const features = [
  {
    title: 'API access',
    desc: 'Send emails programmatically via our REST API. Integrate with any stack in minutes.'
  },
  {
    title: 'Marketing campaigns',
    desc: 'Launch targeted email campaigns after warm-up. Works with major marketing platforms.'
  },
  {
    title: 'Template editor',
    desc: 'Design emails with our built-in editor. Ready-to-use templates for any campaign type.'
  },
]

export default function WhyUs() {
  const scrollToFeatures = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className={styles.whyus} id="why">
      <div className={styles['whyus-header']}>
        <span className={styles['whyus-tag']}>WHY CHOOSE US</span>
        <h2 className={styles['whyus-title']}>Built on proof,<br/>not promises</h2>
      </div>

      {}
      <ul className={styles['whyus-stats']}>
        {stats.map((s) => (
          <li className={styles['whyus-stat']} key={s.num}>
            <span className={styles['whyus-stat-num']}>{s.num}</span>
            <span className={styles['whyus-stat-label']}>{s.label}</span>
          </li>
        ))}
      </ul>

      <div className={styles['whyus-box']}>
        {}
        <ul className={styles['whyus-box-grid']}>
          {features.map((f) => (
            <li className={styles['whyus-feature']} key={f.title}>
              <h3 className={styles['whyus-feature-title']}>{f.title}</h3>
              <p className={styles['whyus-feature-desc']}>{f.desc}</p>
            </li>
          ))}
        </ul>

        <div className={styles['whyus-box-footer']}>
          <button className={styles['whyus-btn']} onClick={scrollToFeatures}>
            Explore all features →
          </button>
        </div>
      </div>
    </section>
  )
}