import React from 'react'
import { useTexture } from '@react-three/drei'
import {useMemo, useRef, useEffect} from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import vertexShader from '../shaders/vertex.glsl'
import fragmentShader from '../shaders/fragment.glsl'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useNavigate } from 'react-router-dom'


  const IMAGE_URL = [
    "https://plus.unsplash.com/premium_photo-1796830255108-266af00eb7db?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

    "https://plus.unsplash.com/premium_photo-1796830255204-0208ddba6968?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

    "https://images.unsplash.com/photo-1678693833336-7f39fa5c9ef5?q=80&w=668&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

    "https://images.unsplash.com/photo-1717781065018-1377ecfc89e3?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

    "https://plus.unsplash.com/premium_photo-1795379449882-70477eb8cb00?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

    "https://plus.unsplash.com/premium_photo-1669829638352-7d1c3a306a5c?q=80&w=1092&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"

  ]

  const CARD_H = 1.1
  const CARD_W = 2
  const RADIUS = 3
  const TOTAL_CARDS = IMAGE_URL.length
  const LERP_RATIO = 0.05

  const Card = ({ texture, index, scrollSpeedRef, radius, w, h }) => {
    const angle = (index / TOTAL_CARDS) * Math.PI * 2

    const position = useMemo(
      () => [Math.sin(angle) * radius, 0, Math.cos(angle) * radius],
      [angle, radius]
    )

    const uniforms = useMemo(() => ({
      uTexture: { value: texture },
      uScrollSpeed: { value: 0 },
      uPlaneAspect: { value: w / h },
      uImageAspect: { value: texture.image.width / texture.image.height },
    }), [texture])

    const materialRef = useRef(null)

    useFrame(() => {
      const u = materialRef.current?.uniforms
      if (!u) return
      u.uScrollSpeed.value = scrollSpeedRef.current
      u.uPlaneAspect.value = w / h
    })

    const navigate = useNavigate()

    const handleClick = (index) => {

      navigate(`/project/${index}`)
    }

    return (
      <mesh 
      onPointerEnter={()=>(document.body.style.cursor = "pointer")}
      onPointerLeave={()=>(document.body.style.cursor = "default")}

      onClick={() => handleClick(index)}
      position={position} 
      rotation={[0, angle, 0]} 
      scale={[w, h, 1]}>
        <planeGeometry args={[1, 1, 32, 32]} />
        <shaderMaterial
          side={THREE.DoubleSide}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          ref={materialRef}
        />
      </mesh>
    )
  }

const Experience = () => {
  const textures = useTexture(IMAGE_URL)
  const groupRef = useRef()

  const currentRotationRef = useRef(0)
  const targetRotationRef = useRef(0)
  const scrollSpeedRef = useRef(0)
  const targetScrollSpeedRef = useRef(0)
  const targetMouseRef = useRef({ x: 0, y: 0 })
  const currentMouseRef = useRef({ x: 0, y: 0 })

  const { gl, viewport, size } = useThree()

  const isMobile = size.width < 768

  const layout = useMemo(() => {
    if (isMobile) {
      const radius = viewport.width * 0.42
      const w = radius * 0.85
      return { radius, w, h: w * 1.5, scale: 1 }
    }
    return { radius: RADIUS, w: CARD_W, h: CARD_H, scale: Math.min(1, viewport.width / 7) }
  }, [isMobile, viewport.width])

  useEffect(() => {
    groupRef.current.rotation.order = 'ZXY'
  }, [])

  // wheel (desktop) + touch swipe (mobile)
  useEffect(() => {
    const canvas = gl.domElement

    const spin = (amount) => {
      targetRotationRef.current += amount
      targetScrollSpeedRef.current += amount
    }

    const handleWheel = (e) => {
      e.preventDefault()
      spin(e.deltaY * 0.003)
    }

    let lastX = null
    const handleTouchStart = (e) => {
      lastX = e.touches[0].clientX
    }
    const handleTouchMove = (e) => {
      e.preventDefault()
      const x = e.touches[0].clientX
      if (lastX !== null) spin((x - lastX) * 0.01) // flip the sign if it feels reversed
      lastX = x
    }
    const handleTouchEnd = () => {
      lastX = null
    }

    canvas.addEventListener('wheel', handleWheel, { passive: false })
    canvas.addEventListener('touchstart', handleTouchStart, { passive: true })
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false })
    canvas.addEventListener('touchend', handleTouchEnd)

    return () => {
      canvas.removeEventListener('wheel', handleWheel)
      canvas.removeEventListener('touchstart', handleTouchStart)
      canvas.removeEventListener('touchmove', handleTouchMove)
      canvas.removeEventListener('touchend', handleTouchEnd)
    }
  }, [gl])

  // mouse tilt (stays at 0 on touch devices)
  useEffect(() => {
    const handleMouseMove = (e) => {
      targetMouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      targetMouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useFrame(() => {
    if (!groupRef.current) return

    currentRotationRef.current += (targetRotationRef.current - currentRotationRef.current) * LERP_RATIO
    scrollSpeedRef.current += (targetScrollSpeedRef.current - scrollSpeedRef.current) * LERP_RATIO
    targetScrollSpeedRef.current *= 0.8

    currentMouseRef.current.x += (targetMouseRef.current.x - currentMouseRef.current.x) * 0.05
    currentMouseRef.current.y += (targetMouseRef.current.y - currentMouseRef.current.y) * 0.05

    groupRef.current.rotation.y = currentRotationRef.current + currentMouseRef.current.x * 0.1
    groupRef.current.rotation.x = -currentMouseRef.current.y * 0.19
    groupRef.current.rotation.z = -currentMouseRef.current.x * 0.08
  })

  useMemo(() => {
    textures.forEach((tex) => {
      tex.minFilter = THREE.LinearFilter
      tex.magFilter = THREE.LinearFilter
      tex.colorSpace = THREE.SRGBColorSpace
    })
  }, [textures])

  return (
    <group ref={groupRef} scale={layout.scale}>
      {textures.map((texture, idx) => (
        <Card
          key={idx}
          index={idx}
          texture={texture}
          scrollSpeedRef={scrollSpeedRef}
          radius={layout.radius}
          w={layout.w}
          h={layout.h}
        />
      ))}
    </group>
  )
}

export default Experience