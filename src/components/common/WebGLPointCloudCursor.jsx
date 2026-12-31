import { useEffect, useRef } from 'react'

export function WebGLPointCloudCursor() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const gl =
      canvas.getContext('webgl', { alpha: true, antialias: true }) ||
      canvas.getContext('experimental-webgl', { alpha: true, antialias: true })

    if (!gl) return

    let isRunning = true
    let animationId = null

    const palette = [
      [0.78, 0.54, 0.32],
      [0.82, 0.68, 0.38],
      [0.22, 0.45, 0.35],
      [0.65, 0.70, 0.65],
      [0.40, 0.55, 0.46],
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

    const PARTICLE_COUNT = 950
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
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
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
        mouse.x += (mouse.targetX - mouse.x) * 0.18
        mouse.y += (mouse.targetY - mouse.y) * 0.18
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

          const angle = Math.atan2(dy, dx)
          const swirl = 0.4
          p.vx += Math.cos(angle + swirl) * force
          p.vy += Math.sin(angle + swirl) * force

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
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  )
}
