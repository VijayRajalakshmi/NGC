import * as THREE from 'three'

/**
 * Creates custom 3D Hexagonal Rings with metallic surfaces and accent edges.
 * Optimized for Light Background (Palette A: Electric Blue + Violet + Coral + Silver).
 */
export function createHexagonStructure() {
  const group = new THREE.Group()

  // Materials
  const electricBlueMaterial = new THREE.MeshStandardMaterial({
    color: 0x465CFF,
    metalness: 0.85,
    roughness: 0.25,
    wireframe: false,
  })

  const violetRingMaterial = new THREE.MeshStandardMaterial({
    color: 0x8055E8,
    metalness: 0.85,
    roughness: 0.25,
  })

  const silverMetalMaterial = new THREE.MeshStandardMaterial({
    color: 0xC8D2DC,
    metalness: 0.9,
    roughness: 0.2,
  })

  // Helper to create a 3D regular hexagon ring
  const createHexRing = (radius, tubeRadius, segments = 6) => {
    return new THREE.TorusGeometry(radius, tubeRadius, 8, segments)
  }

  // 1. Large Outer Hexagon Ring (Electric Blue)
  const outerHexGeom = createHexRing(2.6, 0.04)
  const outerHexMesh = new THREE.Mesh(outerHexGeom, electricBlueMaterial)
  outerHexMesh.rotation.z = Math.PI / 6
  group.add(outerHexMesh)

  // 2. Mid Hexagon Ring (Violet with subtle tilt)
  const midHexGeom = createHexRing(2.0, 0.055)
  const midHexMesh = new THREE.Mesh(midHexGeom, violetRingMaterial)
  midHexMesh.rotation.x = 0.35
  midHexMesh.rotation.y = 0.2
  group.add(midHexMesh)

  // 3. Inner Hexagon Ring (Silver Components)
  const innerHexGeom = createHexRing(1.4, 0.045)
  const innerHexMesh = new THREE.Mesh(innerHexGeom, silverMetalMaterial)
  innerHexMesh.rotation.z = Math.PI / 2
  innerHexMesh.rotation.y = -0.25
  group.add(innerHexMesh)

  // 4. Fine Metallic Orbital Wireframes (Violet/Blue)
  const wireGeom = new THREE.RingGeometry(2.8, 2.82, 64)
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x8055E8,
    wireframe: true,
    transparent: true,
    opacity: 0.25,
    side: THREE.DoubleSide,
  })
  const orbitalWire = new THREE.Mesh(wireGeom, wireMat)
  orbitalWire.rotation.x = Math.PI / 3
  group.add(orbitalWire)

  // Store meshes on group for animation hooks
  group.userData = {
    outerHexMesh,
    midHexMesh,
    innerHexMesh,
    orbitalWire,
    update: (time) => {
      outerHexMesh.rotation.z = Math.PI / 6 + Math.sin(time * 0.4) * 0.15
      outerHexMesh.rotation.x = Math.cos(time * 0.3) * 0.1

      midHexMesh.rotation.y += 0.003
      midHexMesh.rotation.z += 0.002

      innerHexMesh.rotation.x -= 0.004
      innerHexMesh.rotation.y -= 0.003

      orbitalWire.rotation.z -= 0.002
    },
    dispose: () => {
      outerHexGeom.dispose()
      midHexGeom.dispose()
      innerHexGeom.dispose()
      wireGeom.dispose()
      electricBlueMaterial.dispose()
      violetRingMaterial.dispose()
      silverMetalMaterial.dispose()
      wireMat.dispose()
    },
  }

  return group
}
