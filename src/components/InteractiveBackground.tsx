import { useEffect, useRef } from 'react'

/** 50 drifting nodes — one per visual language — that connect and bend toward the pointer. */
export default function InteractiveBackground() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, raf = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const mouse = { x: -9999, y: -9999 }
    const nodes = Array.from({ length: 50 }, (_, i) => ({
      x: Math.random(), y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0006, vy: (Math.random() - 0.5) * 0.0006,
      r: i % 7 === 0 ? 2.4 : 1.3,
    }))
    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width; h = rect.height
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const n of nodes) {
        if (!reduce) {
          n.x += n.vx; n.y += n.vy
          if (n.x < 0 || n.x > 1) n.vx *= -1
          if (n.y < 0 || n.y > 1) n.vy *= -1
        }
      }
      const pts = nodes.map((n) => {
        let x = n.x * w, y = n.y * h
        const dx = mouse.x - x, dy = mouse.y - y
        const d = Math.hypot(dx, dy)
        if (d < 220) { x += dx * 0.12 * (1 - d / 220); y += dy * 0.12 * (1 - d / 220) }
        return { x, y, r: n.r, near: d < 220 }
      })
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y)
          if (d < 150) {
            const near = pts[i].near || pts[j].near
            ctx.strokeStyle = near ? `rgba(180,138,90,${0.55 * (1 - d / 150)})` : `rgba(241,235,223,${0.08 * (1 - d / 150)})`
            ctx.lineWidth = near ? 0.9 : 0.6
            ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke()
          }
        }
      }
      for (const p of pts) {
        ctx.fillStyle = p.near ? '#B48A5A' : 'rgba(241,235,223,.35)'
        ctx.beginPath(); ctx.arc(p.x, p.y, p.near ? p.r + 1 : p.r, 0, Math.PI * 2); ctx.fill()
      }
      if (!reduce) raf = requestAnimationFrame(draw)
    }
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left; mouse.y = e.clientY - rect.top
      if (reduce) draw()
    }
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999 }
    resize(); draw()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />
}
