import React, { createContext, useCallback, useContext, useEffect, useRef } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import html2canvas from 'html2canvas-pro'

const DPR = Math.min(window.devicePixelRatio || 1, 1.5)
const BURN_DURATION = 4

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

const fragmentShader = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTex;
  uniform float uProgress;
  uniform float uTime;
  uniform float uAspect;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p *= 2.0;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 p = vec2(vUv.x * uAspect, vUv.y);

    // burn order: mostly noise, slightly biased so it starts at the bottom
    float d = fbm(p * 3.0) * 0.65 + vUv.y * 0.35;

    // small flicker so the edge feels alive
    float flicker = (noise(p * 25.0 + uTime * 3.0) - 0.5) * 0.03;

    // the burn front moves from "nothing burnt" to "everything burnt"
    float front = mix(-0.3, 1.1, uProgress);
    float edge = d - front + flicker;      // > 0 paper, < 0 burnt

    if (edge < -0.05) discard;

    vec3 col = texture2D(uTex, vUv).rgb;

    // paper scorches before it ignites
    float scorch = 1.0 - smoothstep(0.0, 0.22, edge);
    col = mix(col, col * 0.08, scorch);

    // glowing fire band right at the edge
    float heat = 1.0 - smoothstep(0.0, 0.06, edge);
    vec3 fire = mix(vec3(0.85, 0.10, 0.0), vec3(1.0, 0.85, 0.30), heat * heat);
    col = mix(col, fire, heat);

    // embers fade out past the edge
    float alpha = smoothstep(-0.05, 0.0, edge);
    gl_FragColor = vec4(col, alpha);
  }
`

const BurnContext = createContext(null)
export const useBurn = () => useContext(BurnContext)

// run the burn on a canvas that holds the "old page"; swap() is called once the first frame is on screen
const play = (snapshot, swap) =>
  new Promise((resolve) => {
    const canvas = document.createElement('canvas')
    Object.assign(canvas.style, {
      position: 'fixed',
      inset: '0',
      width: '100vw',
      height: '100vh',
      zIndex: '9999',
    })
    document.body.appendChild(canvas)

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true })
    renderer.setPixelRatio(DPR)
    renderer.setSize(window.innerWidth, window.innerHeight, false)

    const texture = new THREE.CanvasTexture(snapshot)
    texture.minFilter = THREE.LinearFilter
    texture.generateMipmaps = false

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      uniforms: {
        uTex: { value: texture },
        uProgress: { value: 0 },
        uTime: { value: 0 },
        uAspect: { value: window.innerWidth / window.innerHeight },
      },
    })

    const geometry = new THREE.PlaneGeometry(2, 2)
    const scene = new THREE.Scene()
    scene.add(new THREE.Mesh(geometry, material))
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)

    // first frame = exact copy of the old page, so there is no flash
    renderer.render(scene, camera)
    swap?.()

    const state = { p: 0 }
    gsap.to(state, {
      p: 1,
      duration: BURN_DURATION,
      ease: 'sin.inOut',
      delay: 0.15, // let the new page mount underneath
      onUpdate: () => {
        material.uniforms.uProgress.value = state.p
        material.uniforms.uTime.value = performance.now() / 1000
        renderer.render(scene, camera)
      },
      onComplete: () => {
        texture.dispose()
        material.dispose()
        geometry.dispose()
        renderer.dispose()
        canvas.remove()
        resolve()
      },
    })
  })

  // paints each .outline-word onto the snapshot, matching the CSS in index.css
const drawOutlineWords = (canvas, scale) => {
  const ctx = canvas.getContext('2d')

  ctx.save()
  ctx.setTransform(1, 0, 0, 1, 0, 0)   // new: drop html2canvas's leftover scale/translate


  document.querySelectorAll('.outline-word').forEach((el) => {
    const r = el.getBoundingClientRect()
    if (r.bottom < 0 || r.top > window.innerHeight) return

    const cs = getComputedStyle(el)
    const text = el.dataset.text
    const x = r.left * scale

    ctx.font = `${cs.fontWeight} ${parseFloat(cs.fontSize) * scale}px ${cs.fontFamily}`
    ctx.textBaseline = 'alphabetic'
    ctx.textAlign = 'left'
    ctx.lineJoin = 'miter'

    // place the baseline the way CSS does inside a 0.9 line-height box
    const m = ctx.measureText(text)
    const asc = m.fontBoundingBoxAscent
    const desc = m.fontBoundingBoxDescent
    const y = r.top * scale + (r.height * scale - (asc + desc)) / 2 + asc

    // same stops as the CSS gradient
    const grad = ctx.createLinearGradient(x, 0, x + r.width * scale, 0)
    grad.addColorStop(0, '#6d28d9')
    grad.addColorStop(0.55, '#9333ea')
    grad.addColorStop(0.72, '#d946ef')
    grad.addColorStop(0.9, '#ff6a00')
    grad.addColorStop(1, '#ffc233')

    const paint = (style) => {
      ctx.lineWidth = 8 * scale
      ctx.strokeStyle = style
      ctx.fillStyle = style
      ctx.strokeText(text, x, y)
      ctx.fillText(text, x, y)
    }

    // 1) hard purple shadow, with the soft glow cast from it
    ctx.save()
    ctx.translate(8 * scale, 8 * scale)
    ctx.shadowColor = 'rgba(147, 51, 234, 0.55)'
    ctx.shadowBlur = 22 * scale
    ctx.shadowOffsetX = 8 * scale
    ctx.shadowOffsetY = 8 * scale
    paint('#9333ea')
    ctx.restore()

    // 2) gradient stroke
    paint(grad)

    // 3) black letters on top
    ctx.fillStyle = '#000'
    ctx.fillText(text, x, y)
  })

  ctx.restore()
}


export const BurnProvider = ({ children }) => {
  const busy = useRef(false)
  const didLoader = useRef(false)

  // page -> page
  const burn = useCallback(async (swapPage) => {
    if (busy.current) return
    busy.current = true

    try {
      const snapshot = await html2canvas(document.documentElement, {
  x: window.scrollX,
  y: window.scrollY,
  width: window.innerWidth,
  height: window.innerHeight,
  scale: DPR,
  useCORS: true,
  backgroundColor: '#ebebeb',
  logging: false,
  ignoreElements: (el) => el.classList?.contains('outline-word'),
})

drawOutlineWords(snapshot, DPR)   // new

      await play(snapshot, () => {
        swapPage()
        window.scrollTo(0, 0)
      })
    } catch (err) {
      console.warn('Burn transition failed, switching page without it', err)
      swapPage()
    } finally {
      busy.current = false
    }
  }, [])

  // loader: burn a solid dark screen away on the first load (delete this effect if you don't want it)
  useEffect(() => {
    if (didLoader.current) return
    didLoader.current = true
    busy.current = true

    const c = document.createElement('canvas')
    c.width = c.height = 2
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#0b0b0b'
    ctx.fillRect(0, 0, 2, 2)

    play(c).finally(() => { busy.current = false })
  }, [])

  return <BurnContext.Provider value={burn}>{children}</BurnContext.Provider>
}