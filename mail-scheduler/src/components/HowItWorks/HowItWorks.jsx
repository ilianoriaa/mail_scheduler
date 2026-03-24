import './HowItWorks.css'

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
  return (
    <section className="hiw" id="how">

      <h2 className="hiw-title">How it works</h2>

      <div className="hiw-body">

        <svg className="hiw-curve" viewBox="0 0 1000 120" preserveAspectRatio="none">
          <path
            d="M 140 30 C 250 30, 280 90, 400 90 C 520 90, 550 30, 670 30 C 790 30, 820 90, 940 90"
            fill="none"
            stroke="#8D2645"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />
        </svg>

        <div className="hiw-cards">
          {steps.map((step) => (
            <div className="hiw-card" key={step.num}>
              <span className="hiw-num">{step.num}</span>
              <h3 className="hiw-card-title">{step.title}</h3>
              <p className="hiw-card-desc">{step.desc}</p>
            </div>
          ))}
        </div>

      </div>

    </section>
  )
}