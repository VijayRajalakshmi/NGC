import * as THREE from 'three'

/**
 * Creates the central 3D Engineering Core inspired by Next Gen Crafter's identity.
 * Features a silver central core floating inside violet wireframe facet layers with coral nodes.
 */
export function createEngineeringCore() {
  const group = new THREE.Group()

  // Central Icosahedron (Silver/Steel Metallic)
  const coreGeom = new THREE.IcosahedronGeometry(0.72, 1)
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0x8C9AA8,
    roughness: 0.2,
    metalness: 0.9,
    flatShading: true,
  })
  const coreMesh = new THREE.Mesh(coreGeom, coreMat)
  group.add(coreMesh)

  // Glowing Outer Wireframe Cage (Violet)
  const cageGeom = new THREE.IcosahedronGeometry(0.9, 0)
  const cageMat = new THREE.MeshStandardMaterial({
    color: 0x8055E8,
    emissive: 0x8055E8,
    emissiveIntensity: 0.8,
    wireframe: true,
    transparent: true,
    opacity: 0.85,
  })
  const cageMesh = new THREE.Mesh(cageGeom, cageMat)
  group.add(cageMesh)

  // Inner Light Emitting Core Sphere (Coral)
  const innerSphereGeom = new THREE.SphereGeometry(0.38, 16, 16)
  const innerSphereMat = new THREE.MeshBasicMaterial({
    color: 0xFF684A,
  })
  const innerSphere = new THREE.Mesh(innerSphereGeom, innerSphereMat)
  group.add(innerSphere)

  // Point light from within the core (Coral)
  const coreLight = new THREE.PointLight(0xFF684A, 3.2, 12, 1.2)
  group.add(coreLight)

  group.userData = {
    coreMesh,
    cageMesh,
    innerSphere,
    coreLight,
    update: (time) => {
      coreMesh.rotation.y += 0.006
      coreMesh.rotation.x += 0.004

      cageMesh.rotation.y -= 0.008
      cageMesh.rotation.z += 0.005

      // Subtle breathing scale
      const scale = 1 + Math.sin(time * 2.2) * 0.06
      innerSphere.scale.set(scale, scale, scale)
      coreLight.intensity = 2.8 + Math.sin(time * 2.2) * 1.0
    },
    dispose: () => {
      coreGeom.dispose()
      cageGeom.dispose()
      innerSphereGeom.dispose()
      coreMat.dispose()
      cageMat.dispose()
      innerSphereMat.dispose()
    },
  }

  return group
}
