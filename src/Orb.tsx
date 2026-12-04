
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Environment, Lightformer } from '@react-three/drei'
import { useRef, useEffect } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function MetallicObject() {
  const { camera } = useThree()
  const sphereRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  const groupRef = useRef<THREE.Group>(null)
const interactionRef = useRef<THREE.Group>(null)
const clickRotation = useRef(0)
const hoverScale = useRef(1)
const hoverGlow = useRef(0.18)
  // Scroll-linked rotation of the whole object
  useEffect(() => {
    const group = groupRef.current
    if (!group) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    const tween = gsap.to(group.rotation, {
      y: Math.PI * 2,
      x: Math.PI * 0.5,
      ease: 'none',
      scrollTrigger: {
        trigger: 'main',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 2,
      },
    })

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  useFrame((state, delta) => {
  if (sphereRef.current) sphereRef.current.rotation.y += delta * 0.12
  if (interactionRef.current && clickRotation.current > 0) {
  interactionRef.current.rotation.y += clickRotation.current * delta
  clickRotation.current = THREE.MathUtils.damp(
    clickRotation.current,
    0,
    5,
    delta
  )
}
  if (ringRef.current) ringRef.current.rotation.z += delta * 0.08

  if (interactionRef.current) {
    const targetX = -state.pointer.y * 0.25
    const targetY = state.pointer.x * 0.35

    interactionRef.current.rotation.x = THREE.MathUtils.lerp(
      interactionRef.current.rotation.x,
      targetX,
      1 - Math.exp(-delta * 4)
    )

    interactionRef.current.rotation.y = THREE.MathUtils.lerp(
      interactionRef.current.rotation.y,
      targetY,
      1 - Math.exp(-delta * 4)
    )
  }

  state.camera.position.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.15
  // Breathing effect
if (sphereRef.current) {
  const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.2) * 0.015
  sphereRef.current.scale.setScalar(pulse)
}
// Hover glow animation
if (sphereRef.current) {
  const material = sphereRef.current.material as THREE.MeshStandardMaterial

  const targetGlow = hoverGlow.current +
    Math.sin(state.clock.elapsedTime * 1.2) * 0.02

  material.emissiveIntensity = THREE.MathUtils.lerp(
    material.emissiveIntensity,
    targetGlow,
    1 - Math.exp(-delta * 5)
  )
}
// Hover scale animation
if (interactionRef.current) {
  const targetScale = hoverScale.current
  const currentScale = interactionRef.current.scale.x

  const smoothScale = THREE.MathUtils.lerp(
    currentScale,
    targetScale,
    1 - Math.exp(-delta * 5)
  )

  interactionRef.current.scale.setScalar(smoothScale)
}
// Smooth camera movement
camera.position.z = THREE.MathUtils.lerp(
  camera.position.z,
  5.5 - Math.abs(state.pointer.y) * 0.3,
  1 - Math.exp(-delta * 3)
)
})
return (
  <Float speed={1} rotationIntensity={0.1} floatIntensity={0.3}>
    <group
  ref={interactionRef}
  onClick={() => {
    
    clickRotation.current = 8
  }}
onPointerOver={() => {
  hoverScale.current = 1.08
  hoverGlow.current = 0.38
}}
onPointerOut={() => {
  hoverScale.current = 1
  hoverGlow.current = 0.18
}}
>
      <group ref={groupRef}>
        <meshStandardMaterial
  color="#d4c5a0"
  metalness={0.9}
  roughness={0.22}
  emissive="#5c4520"
  emissiveIntensity={0.18}
/>
        <mesh ref={ringRef}>
          <torusGeometry args={[1.8, 0.012, 16, 200]} />
          <meshStandardMaterial
  color="#d4b477"
  metalness={1}
  roughness={0.2}
  emissive="#5c4520"
  emissiveIntensity={0.12}
/>
        </mesh>

        <mesh rotation={[1.1, 0.4, 0.5]}>
          <torusGeometry args={[2.05, 0.008, 16, 200]} />
          <meshStandardMaterial
  color="#9c8252"
  metalness={1}
  roughness={0.25}
/>
        </mesh>
           </group>
    </group>
    </Float>
  )
}

export default function Orb() {
  return (
    <Canvas
      dpr={[1, 1.75]}
    camera={{ position: [0, 0, 5.5], fov: 45 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
     <ambientLight intensity={0.25} color="#d4b477" />
      <directionalLight position={[3, 4, 3]} intensity={2} />
      <pointLight
  position={[-3, -2, -2]}
  intensity={2}
  color="#d4b477"
/>

      {/* Local, generated reflections: metal needs something to reflect.
          No network fetch, unlike drei's HDR presets. */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={4} position={[0, 3, 4]} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={2} position={[-4, 0, -2]} scale={[3, 6, 1]} />
        <Lightformer form="rect" intensity={1.5} position={[4, -1, 1]} scale={[2, 5, 1]} />
      </Environment>

      <MetallicObject />
    </Canvas>
  )
}
