'use client'

import { useRef, useMemo, useState } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

const posterImages = [
  'https://images.unsplash.com/photo-1556704546-c61dd42072c3?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1676957486443-bff259aa5fc0?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1761142681497-b2dc51f4e28c?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1621281913335-d7eab53b3e26?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1708600140738-cc754b351c9c?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1641078609661-413db0e3ad98?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1758232589439-f5ec09dc92c2?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1611656976619-402355ecd2a4?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1656985611572-24dac345e8ca?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1643159099326-3b9ccbced346?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1571850447508-b0e0de962e87?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1759464999169-728ec2ca387c?w=300&h=450&fit=crop',
]

function GlassPoster({
  position,
  rotation,
  image,
}: {
  position: [number, number, number]
  rotation: [number, number, number]
  image: string
}) {
  const texture = useLoader(THREE.TextureLoader, image)

  // Clear visible posters like the movie cards below
  const material = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      map: texture,
      transparent: false,
      roughness: 0.3,
      metalness: 0,
      side: THREE.DoubleSide,
    })
  }, [texture])

  return (
    <mesh position={position} rotation={rotation} material={material}>
      <planeGeometry args={[0.85, 1.25]} />
    </mesh>
  )
}

function PosterCylinder() {
  const groupRef = useRef<THREE.Group>(null)
  const floatRef = useRef(0)

  const posterCount = 12
  const radius = 2.2
  const posterHeight = 0

  // Calculate poster positions around the cylinder
  const posterConfigs = useMemo(() => {
    return posterImages.map((image, index) => {
      const angle = (index / posterCount) * Math.PI * 2
      const x = Math.sin(angle) * radius
      const z = Math.cos(angle) * radius
      const rotationY = angle + Math.PI // Face outward

      return {
        position: [x, posterHeight, z] as [number, number, number],
        rotation: [0, rotationY, 0] as [number, number, number],
        image,
      }
    })
  }, [])

  useFrame((state) => {
    if (groupRef.current) {
      // Subtle floating motion only (rotation handled by OrbitControls)
      floatRef.current = Math.sin(state.clock.elapsedTime * 0.3) * 0.05
      groupRef.current.position.y = floatRef.current
    }
  })

  return (
    <group ref={groupRef}>
      {/* Inner glow ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <ringGeometry args={[radius - 0.1, radius + 0.1, 64]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.03}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Subtle inner light lines */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.6, 0]}>
        <ringGeometry args={[radius - 0.02, radius + 0.02, 64]} />
        <meshBasicMaterial
          color="#8888aa"
          transparent
          opacity={0.08}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.6, 0]}>
        <ringGeometry args={[radius - 0.02, radius + 0.02, 64]} />
        <meshBasicMaterial
          color="#8888aa"
          transparent
          opacity={0.08}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Posters */}
      {posterConfigs.map((config, index) => (
        <GlassPoster
          key={index}
          position={config.position}
          rotation={config.rotation}
          image={config.image}
        />
      ))}
    </group>
  )
}

function Scene() {
  return (
    <>
      {/* Bright ambient light for clear visibility */}
      <ambientLight intensity={1.5} />

      {/* Main light from front */}
      <directionalLight
        position={[5, 5, 5]}
        intensity={1}
        color="#ffffff"
      />

      {/* Fill light from other side */}
      <directionalLight
        position={[-5, 3, 3]}
        intensity={0.8}
        color="#ffffff"
      />

      <PosterCylinder />

      {/* Interactive controls - drag to rotate */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableRotate={true}
        autoRotate={true}
        autoRotateSpeed={0.5}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 2}
      />
    </>
  )
}

export default function FloatingPosters({ isMobile = false }: { isMobile?: boolean }) {
  if (isMobile) {
    return (
      <div className="absolute inset-0 w-full h-full">
        <Canvas
          camera={{
            position: [0, 2, 6],
            fov: 50,
            near: 0.1,
            far: 100,
          }}
          style={{ background: 'transparent' }}
          gl={{ alpha: true, antialias: true }}
          dpr={[1, 2]}
        >
          <Scene />
        </Canvas>

        {/* Gradient overlays for mobile */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-x-0 top-0 h-1/6 bg-gradient-to-b from-[#0A0A0C] to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#0A0A0C] to-transparent" />
        </div>
      </div>
    )
  }

  return (
    <div className="absolute top-0 bottom-0 left-0 h-full" style={{ width: 'calc(100% + 200px)' }}>
      <Canvas
        camera={{
          position: [1, 1.5, 5],
          fov: 42,
          near: 0.1,
          far: 100,
        }}
        style={{ background: 'transparent' }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 2]}
      >
        <Scene />
      </Canvas>

      {/* Minimal gradient overlays for blending edges only */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[#0A0A0C] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#0A0A0C] to-transparent" />
      </div>
    </div>
  )
}
