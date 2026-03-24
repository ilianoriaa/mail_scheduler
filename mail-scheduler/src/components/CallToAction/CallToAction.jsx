import { useEffect, useRef } from 'react'
import './CallToAction.css'

const COUNT = 260

function rnd(a, b) { return a + Math.random() * (b - a) }

export default function CallToAction() {
  const canvasRef = useRef(null)
  const mouse     = useRef({ x: -9999, y: -9999 })
  const particles = useRef([])
  const rafRef    = useRef(null)
  const started   = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx    = canvas.getContext('2d')

    const resize = () => {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }

    const initParticles = () => {
      particles.current = Array.from({ length: COUNT }, () => ({
        x: rnd(0, canvas.width),
        y: rnd(-canvas.height, 0), 
        vx: 0,
        vy: rnd(1, 3),
        size: rnd(66, 92),
        rotation: rnd(0, Math.PI * 2),
        rotSpeed: rnd(-0.02, 0.02),
        opacity: rnd(0.6, 0.95),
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

    const GRAVITY = 0.22
    const FRICTION = 0.92
    const REPEL_R = 130
    const REPEL_FORCE = 14
    const SLEEP_EPS = 0.05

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

        // стены
        if (p.x < p.size/2) p.x = p.size/2
        if (p.x > canvas.width - p.size/2) p.x = canvas.width - p.size/2

        drawEnvelope(ctx, p)
      })

      rafRef.current = requestAnimationFrame(tick)
    }

    const start = () => {
      if (started.current) return
      started.current = true
      resize()
      initParticles()
      rafRef.current = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) start() },
      { threshold: 0.2 }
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

    canvas.addEventListener('mousemove', onMouseMove)
    canvas.addEventListener('mouseleave', onMouseLeave)
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(rafRef.current)
      observer.disconnect()
      canvas.removeEventListener('mousemove', onMouseMove)
      canvas.removeEventListener('mouseleave', onMouseLeave)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section className="cta-section" id="cta">
      <canvas ref={canvasRef} className="cta-canvas" />
      <div className="cta-content">
        <span className="cta-tag">GET STARTED TODAY</span>
        <h2 className="cta-title">Ready to land<br/>in inbox?</h2>
        <p className="cta-sub">
          Join thousands of senders who stopped landing in spam.
        </p>
        <button className="cta-btn">Start</button>
      </div>
    </section>
  )
}