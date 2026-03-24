import { useEffect, useRef } from 'react'
import './Hero.css'

export default function Hero() {
  const h1Ref = useRef(null)
  const h2Ref = useRef(null)
  const h3Ref = useRef(null)

  useEffect(() => {
    const els = [h1Ref.current, h2Ref.current, h3Ref.current]
    setTimeout(() => els[0]?.classList.add('visible'), 100)
    setTimeout(() => els[1]?.classList.add('visible'), 300)
    setTimeout(() => els[2]?.classList.add('visible'), 500)
  }, [])

  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero">

      {/* Левая часть  */}
      <div className="hero-left">
        <div className="hero-title">
          <div className="hw-line" ref={h1Ref}>STOP</div>
          <div className="hw-line" ref={h2Ref}>LANDING</div>
          <div className="hw-line" ref={h3Ref}>IN SPAM</div>
        </div>
        <p className="hero-desc">
          Automatically warm up your domain with natural sending patterns.
          Build sender reputation. Land in inbox.
        </p>
      </div>

      {/* Правая часть */}
      <div className="hero-right">

        {/* Дашборд  */}
        <img src="/src/assets/dash.png" alt="Dashboard" className="hero-dash" />

        {/* Иконка + кнопка  */}
        <div className="hero-bottom">
          <div className="env-wrap">
            <img
              src="https://ssl.gstatic.com/ui/v1/icons/mail/rfr/gmail.ico"
              alt="Gmail"
              style={{ width: '100%', height: 'auto' }}
            />
          </div>
          <button className="hero-btn" onClick={scrollToPricing}>
            View packages
          </button>
        </div>

      </div>
    </section>
  )
}