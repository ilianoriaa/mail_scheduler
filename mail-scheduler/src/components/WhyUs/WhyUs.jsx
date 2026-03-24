import './WhyUs.css'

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
    <section className="whyus" id="why">

      <div className="whyus-header">
        <span className="whyus-tag">WHY CHOOSE US</span>
        <h2 className="whyus-title">Built on proof,<br/>not promises</h2>
      </div>

      <div className="whyus-stats">
        {stats.map((s) => (
          <div className="whyus-stat" key={s.num}>
            <span className="whyus-stat-num">{s.num}</span>
            <span className="whyus-stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="whyus-box">
        <div className="whyus-box-grid">
          {features.map((f) => (
            <div className="whyus-feature" key={f.title}>
              <h4 className="whyus-feature-title">{f.title}</h4>
              <p className="whyus-feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="whyus-box-footer">
          <button className="whyus-btn" onClick={scrollToFeatures}>
            Explore all features →
          </button>
        </div>
      </div>

    </section>
  )
}