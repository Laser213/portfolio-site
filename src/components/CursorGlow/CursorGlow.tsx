import { useEffect, useRef } from 'react'

type TrailPoint = {
  x: number
  y: number
  age: number
}

export default function CursorGlow() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!canvas || !finePointer || reducedMotion) return

    const context = canvas.getContext('2d')
    if (!context) return
    const drawContext = context

    const points: TrailPoint[] = []
    let frame: number | null = null

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = window.innerWidth * ratio
      canvas.height = window.innerHeight * ratio
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const requestDraw = () => {
      if (frame === null) frame = requestAnimationFrame(draw)
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      const targetX = event.clientX
      const targetY = event.clientY

      const previous = points[points.length - 1]
      if (!previous || Math.hypot(previous.x - targetX, previous.y - targetY) > 4) {
        points.push({ x: targetX, y: targetY, age: 0 })
      }

      requestDraw()
    }

    function draw() {
      frame = null
      drawContext.clearRect(0, 0, window.innerWidth, window.innerHeight)

      for (let index = points.length - 1; index >= 0; index -= 1) {
        points[index].age += 1
        if (points[index].age > 32) points.splice(index, 1)
      }

      if (points.length > 1) {
        drawContext.save()
        drawContext.lineCap = 'round'
        drawContext.lineJoin = 'round'

        for (let index = 1; index < points.length; index += 1) {
          const previous = points[index - 1]
          const point = points[index]
          const alpha = Math.max(0, 1 - point.age / 32) * (index / points.length)

          drawContext.beginPath()
          drawContext.moveTo(previous.x, previous.y)
          drawContext.lineTo(point.x, point.y)
          drawContext.strokeStyle = `rgba(172, 137, 255, ${alpha * 0.42})`
          drawContext.shadowColor = 'rgba(119, 96, 255, 0.9)'
          drawContext.shadowBlur = 12
          drawContext.lineWidth = 1.2 + alpha * 2.4
          drawContext.stroke()
        }

        drawContext.restore()
      }

      if (points.length > 0) requestDraw()
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      if (frame !== null) cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  return <canvas ref={canvasRef} className="cursor-trail" aria-hidden="true" />
}
