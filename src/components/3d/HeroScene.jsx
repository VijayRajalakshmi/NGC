import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { createEngineeringCore } from './EngineeringCore.jsx'
import { createHexagonStructure } from './HexagonStructure.jsx'
import { createFloatingNodes } from './FloatingNodes.jsx'
import { createCircuitConnections } from './CircuitConnections.jsx'
import SceneFallback from './SceneFallback.jsx'

function checkWebGLSupport() {
  if (typeof window === 'undefined') return true
  try {
    const testCanvas = document.createElement('canvas')
    const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl')
    return !!gl
  } catch {
    return false
  }
}

export default function HeroScene() {
  const mountRef = useRef(null)
  const [hasWebGL] = useState(checkWebGLSupport)

  useEffect(() => {
    const container = mountRef.current
    if (!container || !hasWebGL) return

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Dimensions
    let width = container.clientWidth || 500
    let height = container.clientHeight || 500

    // Scene
    const scene = new THREE.Scene()

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 50)
    camera.position.set(0, 0, 7.8)

    // Renderer (Alpha true for seamless blending with light background)
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    container.appendChild(renderer.domElement)

    // Master 3D Group
    const masterGroup = new THREE.Group()
    scene.add(masterGroup)

    // Lighting (Tuned for Crisp Light Background Visibility)
    const ambientLight = new THREE.AmbientLight(0xFFFFFF, 1.8)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0x465CFF, 2.2)
    keyLight.position.set(4, 5, 4)
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0x8055E8, 1.8)
    fillLight.position.set(-4, -3, 3)
    scene.add(fillLight)

    const sweepLight = new THREE.PointLight(0xFF684A, 2.2, 15)
    sweepLight.position.set(0, 3, 3)
    scene.add(sweepLight)

    // Construct Composite 3D Engineering Object
    const hexStructure = createHexagonStructure()
    masterGroup.add(hexStructure)

    const core = createEngineeringCore()
    masterGroup.add(core)

    const nodes = createFloatingNodes(24)
    masterGroup.add(nodes)

    const circuits = createCircuitConnections(nodes.userData.positions)
    masterGroup.add(circuits)

    // Mouse Parallax Targets
    let mouseX = 0
    let mouseY = 0
    let targetRotationX = 0
    let targetRotationY = 0

    const handleMouseMove = (event) => {
      const rect = container.getBoundingClientRect()
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1)
      mouseX = Math.max(-1, Math.min(1, x))
      mouseY = Math.max(-1, Math.min(1, y))
      targetRotationY = mouseX * 0.45
      targetRotationX = mouseY * 0.35
    }

    if (!prefersReducedMotion) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true })
    }

    // Animation Loop
    let animationFrameId
    let clock = new THREE.Clock()

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate)

      const elapsedTime = clock.getElapsedTime()

      if (!prefersReducedMotion) {
        // Continuous gentle floating
        masterGroup.position.y = Math.sin(elapsedTime * 0.8) * 0.12
        masterGroup.position.x = Math.cos(elapsedTime * 0.6) * 0.08

        // Smooth Parallax Slerp
        masterGroup.rotation.y += (targetRotationY - masterGroup.rotation.y) * 0.05
        masterGroup.rotation.x += (targetRotationX - masterGroup.rotation.x) * 0.05

        // Idle slow rotation
        masterGroup.rotation.y += 0.002
      }

      // Update Sub-components
      hexStructure.userData?.update?.(elapsedTime)
      core.userData?.update?.(elapsedTime)
      nodes.userData?.update?.(elapsedTime)
      circuits.userData?.update?.(elapsedTime)

      renderer.render(scene, camera)
    }

    animate()

    // Responsive Resize Handler
    const handleResize = () => {
      if (!container) return
      width = container.clientWidth || 500
      height = container.clientHeight || 500
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      if (!prefersReducedMotion) {
        window.removeEventListener('mousemove', handleMouseMove)
      }
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)

      hexStructure.userData?.dispose?.()
      core.userData?.dispose?.()
      nodes.userData?.dispose?.()
      circuits.userData?.dispose?.()

      renderer.dispose()
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement)
      }
    }
  }, [hasWebGL])

  if (!hasWebGL) {
    return <SceneFallback />
  }

  return (
    <div
      ref={mountRef}
      className="hero-3d-scene-viewport"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      aria-label="Interactive 3D Engineering Object"
    />
  )
}
