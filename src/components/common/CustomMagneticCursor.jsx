import { useEffect, useRef, useState } from 'react'
import '../../styles/custom-cursor.css'

export function CustomMagneticCursor() {
  const canvasRef = useRef(null)
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [isHovering, setIsHovering] = useState(false)
  const [isMagnetic, setIsMagnetic] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  // 1. Ultra-Responsive Magnetic Cursor Dot & Ring Physics
  useEffect(() => {
    if (typeof window === 'undefined') return
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if (isTouch) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    let mousePos = { x: -100, y: -100 }
    let ringPos = { x: -100, y: -100 }
    let magneticTarget = null
    let animationId = null
    let lastCheckTime = 0

    const handleMouseMove = (e) => {
      mousePos.x = e.clientX
      mousePos.y = e.clientY
      setIsVisible(true)

      // Direct placement of precision dot (instantaneous 1-to-1 mouse response)
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mousePos.x}px, ${mousePos.y}px, 0)`
      }

      // Throttle interactive element detection to once every ~40ms to keep main thread fast
      const now = performance.now()
      if (now - lastCheckTime > 40) {
        lastCheckTime = now
        const target = e.target
        const interactiveEl = target
          ? target.closest(
              'a, button, input, select, textarea, [role="button"], .primary-button, .method-card, .upload-slot, .nav-cta, .brand, .magnetic-button-wrap'
            )
          : null

        if (interactiveEl) {
          setIsHovering(true)
          const rect = interactiveEl.getBoundingClientRect()
          const centerX = rect.left + rect.width / 2
          const centerY = rect.top + rect.height / 2
          const dist = Math.hypot(e.clientX - centerX, e.clientY - centerY)

          if (dist < Math.max(rect.width, rect.height) * 0.75 + 30) {
            setIsMagnetic(true)
            magneticTarget = {
              x: centerX + (e.clientX - centerX) * 0.35,
              y: centerY + (e.clientY - centerY) * 0.35,
            }
          } else {
            setIsMagnetic(false)
            magneticTarget = null
          }
        } else {
          setIsHovering(false)
          setIsMagnetic(false)
          magneticTarget = null
        }
      }
    }

    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)
    const handleMouseLeave = () => {
      setIsVisible(false)
      setIsHovering(false)
      setIsMagnetic(false)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    document.addEventListener('mouseleave', handleMouseLeave)

    // Smooth physics loop for magnetic follower ring
    const render = () => {
      const targetX = magneticTarget ? magneticTarget.x : mousePos.x
      const targetY = magneticTarget ? magneticTarget.y : mousePos.y

      const ease = magneticTarget ? 0.28 : 0.22
      ringPos.x += (targetX - ringPos.x) * ease
      ringPos.y += (targetY - ringPos.y) * ease

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`
      }

      animationId = requestAnimationFrame(render)
    }

    animationId = requestAnimationFrame(render)

    return () => {
      if (animationId) cancelAnimationFrame(animationId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  // 2. High-Performance WebGL Point Cloud Particle Simulation
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const gl =
      canvas.getContext('webgl', { alpha: true, antialias: false }) ||
      canvas.getContext('experimental-webgl', { alpha: true, antialias: false })

    if (!gl) return

    let isRunning = true
    let animationId = null

    // Palette of Re-Mine AI mineral particles: copper, gold, emerald, platinum, sage
    const palette = [
      [0.78, 0.54, 0.32], // Copper
      [0.82, 0.68, 0.38], // Gold
      [0.22, 0.45, 0.35], // Emerald forest
      [0.65, 0.70, 0.65], // Platinum / Silver
      [0.40, 0.55, 0.46], // Botanical sage
    ]

    const vsSource = `
      attribute vec3 a_position;
      attribute vec3 a_color;
      attribute float a_size;
      attribute float a_alpha;
      varying vec3 v_color;
      varying float v_alpha;
      uniform vec2 u_resolution;

      void main() {
        float aspect = u_resolution.x / u_resolution.y;
        gl_Position = vec4(a_position.x / aspect, a_position.y, a_position.z, 1.0);
        gl_PointSize = a_size;
        v_color = a_color;
        v_alpha = a_alpha;
      }
    `

    const fsSource = `
      precision mediump float;
      varying vec3 v_color;
      varying float v_alpha;

      void main() {
        vec2 coord = gl_PointCoord - vec2(0.5);
        float dist = length(coord);
        if (dist > 0.5) discard;
        float edgeAlpha = smoothstep(0.5, 0.05, dist);
        gl_FragColor = vec4(v_color, v_alpha * edgeAlpha);
      }
    `

    const createShader = (type, src) => {
      const shader = gl.createShader(type)
      gl.shaderSource(shader, src)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader)
        return null
      }
      return shader
    }

    const vertShader = createShader(gl.VERTEX_SHADER, vsSource)
    const fragShader = createShader(gl.FRAGMENT_SHADER, fsSource)
    if (!vertShader || !fragShader) return

    const program = gl.createProgram()
    gl.attachShader(program, vertShader)
    gl.attachShader(program, fragShader)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return

    gl.useProgram(program)

    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)

    // Optimized particle count for 120 FPS smooth rendering
    const PARTICLE_COUNT = 240
    const particles = []

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const u = Math.random()
      const v = Math.random()
      const aspect = window.innerWidth / (window.innerHeight || 1)
      const ox = (u * 2 - 1) * aspect * 1.05
      const oy = v * 2 - 1
      const oz = (Math.random() - 0.5) * 0.4

      const col = palette[Math.floor(Math.random() * palette.length)]
      const baseSize = 2.0 + Math.random() * 3.5
      const baseAlpha = 0.22 + Math.random() * 0.35

      particles.push({
        ox,
        oy,
        oz,
        x: ox,
        y: oy,
        z: oz,
        vx: 0,
        vy: 0,
        r: col[0],
        g: col[1],
        b: col[2],
        baseSize,
        currentSize: baseSize,
        baseAlpha,
        currentAlpha: baseAlpha,
        floatPhase: Math.random() * Math.PI * 2,
        floatSpeed: 0.008 + Math.random() * 0.015,
      })
    }

    const stride = 8
    const bufferData = new Float32Array(PARTICLE_COUNT * stride)

    const vbo = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo)
    gl.bufferData(gl.ARRAY_BUFFER, bufferData.byteLength, gl.DYNAMIC_DRAW)

    const FSIZE = Float32Array.BYTES_PER_ELEMENT
    const aPos = gl.getAttribLocation(program, 'a_position')
    const aCol = gl.getAttribLocation(program, 'a_color')
    const aSize = gl.getAttribLocation(program, 'a_size')
    const aAlpha = gl.getAttribLocation(program, 'a_alpha')
    const uRes = gl.getUniformLocation(program, 'u_resolution')

    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, stride * FSIZE, 0)

    gl.enableVertexAttribArray(aCol)
    gl.vertexAttribPointer(aCol, 3, gl.FLOAT, false, stride * FSIZE, 3 * FSIZE)

    gl.enableVertexAttribArray(aSize)
    gl.vertexAttribPointer(aSize, 1, gl.FLOAT, false, stride * FSIZE, 6 * FSIZE)

    gl.enableVertexAttribArray(aAlpha)
    gl.vertexAttribPointer(aAlpha, 1, gl.FLOAT, false, stride * FSIZE, 7 * FSIZE)

    const mouse = {
      x: -9999,
      y: -9999,
      targetX: -9999,
      targetY: -9999,
      active: false,
    }

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      const aspect = rect.width / (rect.height || 1)
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1)

      mouse.targetX = nx * aspect
      mouse.targetY = ny
      mouse.active = true
    }

    const handleMouseLeave = () => {
      mouse.active = false
      mouse.targetX = -9999
      mouse.targetY = -9999
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseleave', handleMouseLeave, { passive: true })

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const w = window.innerWidth
      const h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uRes, w, h)
    }

    window.addEventListener('resize', handleResize)
    handleResize()

    const handleVisibility = () => {
      if (document.hidden) {
        isRunning = false
      } else {
        isRunning = true
        animationId = requestAnimationFrame(loop)
      }
    }
    document.addEventListener('visibilitychange', handleVisibility)

    const loop = () => {
      if (!isRunning) return

      if (mouse.active) {
        mouse.x += (mouse.targetX - mouse.x) * 0.25
        mouse.y += (mouse.targetY - mouse.y) * 0.25
      } else {
        mouse.x += (-9999 - mouse.x) * 0.1
        mouse.y += (-9999 - mouse.y) * 0.1
      }

      const influenceRadius = 0.38
      const radiusSq = influenceRadius * influenceRadius

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = particles[i]
        p.floatPhase += p.floatSpeed

        const driftX = Math.cos(p.floatPhase) * 0.008
        const driftY = Math.sin(p.floatPhase * 0.7) * 0.008

        const targetX = p.ox + driftX
        const targetY = p.oy + driftY

        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const distSq = dx * dx + dy * dy

        if (distSq < radiusSq && mouse.active) {
          const dist = Math.sqrt(distSq)
          const normDist = dist / influenceRadius
          const force = (1.0 - normDist) * 0.06

          p.vx += (dx / (dist || 1)) * force
          p.vy += (dy / (dist || 1)) * force

          const boost = 1.0 - normDist
          p.currentSize = p.baseSize * (1.0 + boost * 1.5)
          p.currentAlpha = Math.min(0.9, p.baseAlpha + boost * 0.55)
        } else {
          p.currentSize += (p.baseSize - p.currentSize) * 0.08
          p.currentAlpha += (p.baseAlpha - p.currentAlpha) * 0.08
        }

        p.vx += (targetX - p.x) * 0.045
        p.vy += (targetY - p.y) * 0.045

        p.vx *= 0.88
        p.vy *= 0.88

        p.x += p.vx
        p.y += p.vy

        const idx = i * stride
        bufferData[idx] = p.x
        bufferData[idx + 1] = p.y
        bufferData[idx + 2] = p.z
        bufferData[idx + 3] = p.r
        bufferData[idx + 4] = p.g
        bufferData[idx + 5] = p.b
        bufferData[idx + 6] = p.currentSize
        bufferData[idx + 7] = p.currentAlpha
      }

      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)

      gl.bindBuffer(gl.ARRAY_BUFFER, vbo)
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, bufferData)

      gl.drawArrays(gl.POINTS, 0, PARTICLE_COUNT)

      animationId = requestAnimationFrame(loop)
    }

    animationId = requestAnimationFrame(loop)

    return () => {
      isRunning = false
      if (animationId) cancelAnimationFrame(animationId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  return (
    <div className="custom-cursor-container" aria-hidden="true">
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 100,
        }}
      />
      <div
        ref={dotRef}
        className={`custom-cursor-dot ${!isVisible ? 'is-hidden' : ''} ${isHovering ? 'is-hovering' : ''}`}
      />
      <div
        ref={ringRef}
        className={`custom-cursor-ring ${!isVisible ? 'is-hidden' : ''} ${isHovering ? 'is-hovering' : ''} ${isMagnetic ? 'is-magnetic' : ''} ${isClicking ? 'is-clicking' : ''}`}
      />
    </div>
  )
}
