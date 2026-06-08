import { useEffect, useRef } from 'react'
import styles from './CallToAction.module.css'

function rnd(a, b) { return a + Math.random() * (b - a) }

export default function CallToAction() {
  const canvasRef = useRef(null)
  const mouse     = useRef({ x: -9999, y: -9999 })
  const particles = useRef([])
  const rafRef    = useRef(null)
  const started   = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    //  мобильные/планшеты по ширине ИЛИ по наличию тач-скрина
    const isMobileOrTablet = 
      window.innerWidth < 1200 || 
      ('ontouchstart' in window) || 
      (navigator.maxTouchPoints > 0)
    
    // Параметры писем
    const count = isMobileOrTablet ? 12 : 260
    const envelopeSizeMin = isMobileOrTablet ? 30 : 66
    const envelopeSizeMax = isMobileOrTablet ? 45 : 92

    const resize = () => {
      const parent = canvas.parentElement
      if (parent) {
        canvas.width  = parent.clientWidth || window.innerWidth
        canvas.height = parent.clientHeight || window.innerHeight
      } else {
        canvas.width  = canvas.offsetWidth || window.innerWidth
        canvas.height = canvas.offsetHeight || window.innerHeight
      }

      if (canvas.width === 0) canvas.width = window.innerWidth
      if (canvas.height === 0) canvas.height = 600

      if (isMobileOrTablet && started.current) {
        initParticles()
        drawStatic()
      }
    }

    const initParticles = () => {
      const w = canvas.width
      const h = canvas.height

      particles.current = Array.from({ length: count }, () => ({
        x: rnd(0, w),
        y: isMobileOrTablet ? rnd(0, h) : rnd(-h, 0), 
        vx: 0,
        vy: isMobileOrTablet ? 0 : rnd(1, 3),
        size: rnd(envelopeSizeMin, envelopeSizeMax),
        rotation: rnd(0, Math.PI * 2),
        rotSpeed: isMobileOrTablet ? 0 : rnd(-0.02, 0.02),
        opacity: isMobileOrTablet ? rnd(0.25, 0.4) : rnd(0.6, 0.95),
      }))
    }

    const drawEnvelope = (ctx, p) => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rotation)
      ctx.globalAlpha = p.opacity

      const w = p.size
      const h = p.size * 0.72

      ctx.fillStyle = 'rgba(255,255,255,0.9)'
      ctx.beginPath()
      ctx.roundRect(-w/2, -h/2, w, h, 3)
      ctx.fill()

      ctx.fillStyle = 'rgba(200,170,175,0.8)'
      ctx.beginPath()
      ctx.moveTo(-w/2, -h/2)
      ctx.lineTo(0, h * 0.1)
      ctx.lineTo(w/2, -h/2)
      ctx.closePath()
      ctx.fill()

      ctx.fillStyle = 'rgba(180,150,155,0.6)'
      ctx.beginPath()
      ctx.moveTo(-w/2, h/2)
      ctx.lineTo(0, h * 0.1)
      ctx.lineTo(w/2, h/2)
      ctx.closePath()
      ctx.fill()

      ctx.restore()
    }

    const drawStatic = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.current.forEach(p => drawEnvelope(ctx, p))
    }

    const GRAVITY = 0.22
    const FRICTION = 0.92
    const REPEL_R = 130
    const REPEL_FORCE = 14
    const SLEEP_EPS = 0.05

    // Анимационный цикл
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const ps = particles.current

      ps.forEach(p => {
        const dx = p.x - mouse.current.x
        const dy = p.y - mouse.current.y
        const dist = Math.sqrt(dx*dx + dy*dy)

        if (dist < REPEL_R && dist > 0) {
          const nx = dx / dist
          const ny = dy / dist
          const force = (1 - dist / REPEL_R) * REPEL_FORCE

          p.vx += nx * force
          p.vy += ny * force
        }
      })

      for (let i = 0; i < ps.length; i++) {
        for (let j = i + 1; j < ps.length; j++) {
          const a = ps[i], b = ps[j]

          let dx = b.x - a.x
          let dy = b.y - a.y
          let dist = Math.sqrt(dx*dx + dy*dy)
          const minD = (a.size + b.size) * 0.55

          if (dist === 0) dist = 0.1

          if (dist < minD) {
            const nx = dx / dist
            const ny = dy / dist
            const push = (minD - dist) * 0.7

            a.x -= nx * push
            a.y -= ny * push
            b.x += nx * push
            b.y += ny * push
          }
        }
      }

      ps.forEach(p => {
        p.vy += GRAVITY
        p.vx *= FRICTION
        p.vy *= FRICTION

        if (Math.abs(p.vx) < SLEEP_EPS) p.vx = 0
        if (Math.abs(p.vy) < SLEEP_EPS) p.vy = 0

        p.x += p.vx
        p.y += p.vy

        if (p.y > canvas.height - p.size/2) {
          p.y = canvas.height - p.size/2
          p.vy = 0
          p.vx *= 0.8
        }

        if (p.x < p.size/2) p.x = p.size/2
        if (p.x > canvas.width - p.size/2) p.x = canvas.width - p.size/2

        drawEnvelope(ctx, p)
      })

      if (!isMobileOrTablet) {
        rafRef.current = requestAnimationFrame(tick)
      }
    }

    const start = () => {
      if (started.current) return
      started.current = true
      resize()
      initParticles()
      
      if (isMobileOrTablet) {
        drawStatic() // На мобильных просто рисуем один кадр
      } else {
        rafRef.current = requestAnimationFrame(tick) // На ПК запускаем цикл
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) start() },
      { threshold: 0.05 }
    )
    observer.observe(canvas)

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      }
    }

    const onMouseLeave = () => {
      mouse.current = { x: -9999, y: -9999 }
    }

    if (!isMobileOrTablet) {
      canvas.addEventListener('mousemove', onMouseMove)
      canvas.addEventListener('mouseleave', onMouseLeave)
    }
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(rafRef.current)
      observer.disconnect()
      if (!isMobileOrTablet) {
        canvas.removeEventListener('mousemove', onMouseMove)
        canvas.removeEventListener('mouseleave', onMouseLeave)
      }
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section className={styles['cta-section']} id="cta">
      <canvas ref={canvasRef} className={styles['cta-canvas']} />
      <div className={styles['cta-content']}>
        <span className={styles['cta-tag']}>GET STARTED TODAY</span>
        <h2 className={styles['cta-title']}>Ready to land<br/>in inbox?</h2>
        <p className={styles['cta-sub']}>
          Join thousands of senders who stopped landing in spam.
        </p>
        <button className={styles['cta-btn']}>Start</button>
      </div>
    </section>
  )
}