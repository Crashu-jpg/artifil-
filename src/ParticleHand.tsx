import { useEffect, useRef } from 'react'

// A procedural point-cloud hand: particles are sampled from a hand-shaped vector silhouette,
// then animated with restrained surface flow, breathing and depth parallax.
export default function ParticleHand() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const shape = new Path2D(`
      M 88 410
      C 62 393 42 363 35 333
      C 28 305 34 285 51 279
      C 68 273 83 288 96 311
      L 143 391
      C 128 347 108 287 95 244
      C 87 218 95 198 113 194
      C 132 190 145 207 154 232
      L 201 354
      C 192 304 176 235 168 190
      C 163 162 174 143 194 142
      C 215 141 226 160 231 185
      L 262 333
      C 259 291 254 238 253 205
      C 252 179 265 163 284 165
      C 304 167 313 184 313 208
      L 323 338
      C 328 309 340 278 360 267
      C 378 256 397 265 400 284
      C 404 306 389 329 376 350
      C 354 385 337 425 317 455
      C 294 490 261 514 218 521
      C 170 529 126 499 104 459
      C 94 442 89 426 88 410 Z
    `)

    type Particle = { x: number; y: number; ox: number; oy: number; phase: number; size: number; tone: number }
    let particles: Particle[] = []
    let raf = 0
    let width = 0
    let height = 0
    let dpr = 1
    let start = performance.now()
    let reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const build = () => {
      const rect = canvas.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      dpr = Math.min(window.devicePixelRatio || 1, 1.7)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const mobile = width < 600
      const scale = Math.min((width * (mobile ? 0.91 : 0.88)) / 430, (height * (mobile ? 0.72 : 0.9)) / 560)
      const originX = (width - 430 * scale) / 2 + (mobile ? 15 : 5)
      const originY = (height - 560 * scale) / 2 + (mobile ? 4 : 0)
      const off = document.createElement('canvas')
      off.width = 430; off.height = 560
      const octx = off.getContext('2d')!
      octx.fillStyle = '#000'
      octx.fill(shape)
      const pixels = octx.getImageData(0, 0, 430, 560).data
      const points: Array<[number, number]> = []
      const step = mobile ? 3.15 : 2.65
      for (let y = 0; y < 560; y += step) {
        for (let x = 0; x < 430; x += step) {
          const idx = (Math.floor(y) * 430 + Math.floor(x)) * 4 + 3
          if (pixels[idx] > 0 && Math.random() > 0.09) points.push([x, y])
        }
      }
      particles = points.map(([x, y]) => ({
        x: originX + x * scale, y: originY + y * scale,
        ox: originX + x * scale, oy: originY + y * scale,
        phase: Math.random() * Math.PI * 2,
        size: (0.42 + Math.random() * 0.75) * (mobile ? 0.95 : 1),
        tone: Math.random(),
      }))
      // Save transform geometry for animation.
      geometry = { scale, originX, originY }
    }
    let geometry = { scale: 1, originX: 0, originY: 0 }

    const render = (now: number) => {
      const elapsed = (now - start) / 1000
      ctx.clearRect(0, 0, width, height)
      const { scale } = geometry
      const mobile = width < 600
      const breathe = reduced ? 0 : Math.sin(elapsed * 0.75) * 1.7 * scale
      const depth = reduced ? 0 : Math.sin(elapsed * 0.32) * 5 * scale
      const formation = reduced ? 1 : 0.90 + 0.10 * (0.5 + 0.5 * Math.sin(elapsed * 0.42 - 1.1))

      // A faint orbital guide sits behind the hand, not on top of it.
      ctx.save()
      ctx.strokeStyle = 'rgba(35,35,35,0.10)'
      ctx.lineWidth = 0.8
      ctx.beginPath()
      ctx.ellipse(width * (mobile ? 0.64 : 0.57), height * 0.51, width * (mobile ? 0.43 : 0.42), height * 0.39, -0.32, 0.15, Math.PI * 1.8)
      ctx.stroke()
      ctx.restore()

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        const wave = reduced ? 0 : Math.sin(elapsed * 1.05 + p.phase + p.oy * 0.009) * 1.15 * scale
        const driftX = reduced ? 0 : Math.sin(elapsed * 0.55 + p.phase) * 0.72 * scale
        const driftY = reduced ? 0 : Math.cos(elapsed * 0.62 + p.phase * 1.3) * 0.75 * scale
        const x = p.ox + driftX + depth * 0.32 + wave * 0.22
        const y = p.oy + driftY + breathe + wave * 0.18
        const alpha = (0.38 + p.tone * 0.54) * formation
        const radius = p.size * (0.88 + 0.12 * Math.sin(elapsed * 1.3 + p.phase))
        const shade = p.tone > 0.78 ? 105 : p.tone > 0.48 ? 65 : 24
        ctx.fillStyle = `rgba(${shade},${shade},${shade},${alpha})`
        ctx.beginPath()
        ctx.arc(x, y, radius, 0, Math.PI * 2)
        ctx.fill()
      }

      // Sparse peripheral particles create a soft, living edge without breaking the silhouette.
      if (!reduced) {
        for (let i = 0; i < 90; i++) {
          const a = i * 2.399
          const r = (18 + (i % 13) * 5.5) * scale
          const x = geometry.originX + 326 * scale + Math.cos(a + elapsed * 0.07) * r * 1.15
          const y = geometry.originY + 265 * scale + Math.sin(a + elapsed * 0.07) * r * 0.8
          ctx.fillStyle = `rgba(65,65,65,${0.08 + (i % 5) * 0.018})`
          ctx.beginPath(); ctx.arc(x, y, 0.55 * scale, 0, Math.PI * 2); ctx.fill()
        }
      }
      raf = requestAnimationFrame(render)
    }

    build()
    const observer = new ResizeObserver(build)
    observer.observe(canvas)
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotion = () => { reduced = motionQuery.matches }
    motionQuery.addEventListener?.('change', onMotion)
    raf = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      motionQuery.removeEventListener?.('change', onMotion)
    }
  }, [])

  return <canvas ref={canvasRef} className="particle-hand" aria-label="An animated hand formed from monochrome particles" role="img" />
}
