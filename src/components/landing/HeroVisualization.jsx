import { useEffect, useRef, useState } from 'react'
import heroImg from '../../assets/hero_img.png'
import heroWebm from '../../assets/Smartphone_exploded_view_animation_1080p_202608181241.webm'
import heroMp4 from '../../assets/Smartphone_exploded_view_animation_1080p_2026081812411.mp4'
import '../../styles/landing.css'
import '../../styles/hero-visualization.css'

export function HeroVisualization() {
  const containerRef = useRef(null)
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [useDirectVideo, setUseDirectVideo] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    const canvas = canvasRef.current
    if (!video || !canvas) return

    let animationId = null
    let videoCallbackId = null
    let isDestroyed = false

    // Initialize GPU WebGL context for zero-CPU-lag green screen removal
    const gl =
      canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false }) ||
      canvas.getContext('experimental-webgl', { alpha: true, antialias: true, premultipliedAlpha: false })

    if (!gl) {
      setUseDirectVideo(true)
      return
    }

    const vsSource = `
      attribute vec2 a_position;
      attribute vec2 a_texCoord;
      varying vec2 v_texCoord;
      void main() {
        gl_Position = vec4(a_position, 0.0, 1.0);
        v_texCoord = vec2(a_texCoord.x, 1.0 - a_texCoord.y);
      }
    `

    const fsSource = `
      precision mediump float;
      varying vec2 v_texCoord;
      uniform sampler2D u_image;

      void main() {
        vec4 color = texture2D(u_image, v_texCoord);
        float r = color.r;
        float g = color.g;
        float b = color.b;

        // GPU Fragment Shader Green Screen Keying
        if (g > 0.31 && g > r * 1.15 + 0.05 && g > b * 1.15 + 0.05) {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        } else if (g > 0.25 && g > r + 0.03 && g > b + 0.03) {
          float greenness = g - max(r, b);
          float alpha = clamp(1.0 - greenness * 4.0, 0.0, 1.0);
          gl_FragColor = vec4(r, (r + b) * 0.5, b, alpha * color.a);
        } else {
          gl_FragColor = color;
        }
      }
    `

    const createShader = (type, src) => {
      const shader = gl.createShader(type)
      gl.shaderSource(shader, src)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return null
      return shader
    }

    const vertShader = createShader(gl.VERTEX_SHADER, vsSource)
    const fragShader = createShader(gl.FRAGMENT_SHADER, fsSource)
    if (!vertShader || !fragShader) {
      setUseDirectVideo(true)
      return
    }

    const program = gl.createProgram()
    gl.attachShader(program, vertShader)
    gl.attachShader(program, fragShader)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setUseDirectVideo(true)
      return
    }

    gl.useProgram(program)

    // Setup full screen quad [-1, -1] to [1, 1]
    const positionBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    )

    const texCoordBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, texCoordBuffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]),
      gl.STATIC_DRAW
    )

    const aPos = gl.getAttribLocation(program, 'a_position')
    const aTex = gl.getAttribLocation(program, 'a_texCoord')

    gl.enableVertexAttribArray(aPos)
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    gl.enableVertexAttribArray(aTex)
    gl.bindBuffer(gl.ARRAY_BUFFER, texCoordBuffer)
    gl.vertexAttribPointer(aTex, 2, gl.FLOAT, false, 0, 0)

    // GPU Texture Setup
    const texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)

    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)

    const render = () => {
      if (isDestroyed || !video) return

      if (video.readyState >= 2 && video.videoWidth > 0) {
        setIsLoaded(true)
        const w = video.videoWidth
        const h = video.videoHeight

        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w
          canvas.height = h
          gl.viewport(0, 0, w, h)
        }

        if (!video.paused && !video.ended) {
          gl.bindTexture(gl.TEXTURE_2D, texture)
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video)

          gl.clearColor(0, 0, 0, 0)
          gl.clear(gl.COLOR_BUFFER_BIT)
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
        }
      }

      if ('requestVideoFrameCallback' in video) {
        videoCallbackId = video.requestVideoFrameCallback(render)
      } else {
        animationId = requestAnimationFrame(render)
      }
    }

    const startPlay = () => {
      if (video.paused) {
        video.play().catch(() => {})
      }
    }

    startPlay()
    video.addEventListener('loadeddata', startPlay)
    video.addEventListener('canplay', startPlay)

    render()

    return () => {
      isDestroyed = true
      video.removeEventListener('loadeddata', startPlay)
      video.removeEventListener('canplay', startPlay)
      if (videoCallbackId && 'cancelVideoFrameCallback' in video) {
        video.cancelVideoFrameCallback(videoCallbackId)
      }
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
    }
  }, [])

  return (
    <div ref={containerRef} className="hero-device-image">
      {/* Source Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={heroImg}
        style={{
          position: useDirectVideo ? 'relative' : 'absolute',
          width: useDirectVideo ? '100%' : '1px',
          height: useDirectVideo ? 'auto' : '1px',
          opacity: useDirectVideo ? 1 : 0,
          pointerEvents: useDirectVideo ? 'auto' : 'none',
          display: useDirectVideo ? 'block' : 'inline-block',
          maxHeight: '480px',
          objectFit: 'contain',
          borderRadius: '8px',
        }}
      >
        <source src={heroMp4} type="video/mp4" />
        <source src={heroWebm} type="video/webm" />
      </video>

      {!useDirectVideo && (
        <canvas
          ref={canvasRef}
          className="hero-chroma-canvas"
          style={{
            display: 'block',
            width: '100%',
            height: 'auto',
            maxHeight: '480px',
            objectFit: 'contain',
            borderRadius: '8px',
            opacity: isLoaded ? 1 : 0,
            transition: 'opacity 300ms ease',
          }}
        />
      )}
    </div>
  )
}
