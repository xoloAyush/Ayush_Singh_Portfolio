import { Canvas } from '@react-three/fiber'
import React from 'react'
import Experience from './Experience'
import { OrbitControls } from '@react-three/drei'

const isTouch =
  typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

const Three = () => {
  return (
    <div className="fixed inset-0 w-full h-dvh z-[60] touch-none">
      <Canvas dpr={[1, 2]}>
        {/* <OrbitControls enableZoom={false} enablePan={false} enableRotate={!isTouch} /> */}
        <Experience />
      </Canvas>
    </div>
  )
}

export default Three