import * as THREE from 'three'

/**
 * Creates instanced glowing coral connection nodes across the 3D space.
 */
export function createFloatingNodes(count = 24) {
  const group = new THREE.Group()

  const nodeGeom = new THREE.SphereGeometry(0.065, 12, 12)
  const nodeMat = new THREE.MeshStandardMaterial({
    color: 0xFF684A,
    emissive: 0xFF684A,
    emissiveIntensity: 1.2,
    roughness: 0.2,
    metalness: 0.8,
  })

  const instancedMesh = new THREE.InstancedMesh(nodeGeom, nodeMat, count)
  const dummy = new THREE.Object3D()
  const initialPositions = []

  // Generate hexagonal vertex coordinates and satellite orbital positions
  for (let i = 0; i < count; i++) {
    let x, y, z
    if (i < 6) {
      // Hexagon 1 vertices
      const angle = (i / 6) * Math.PI * 2
      x = Math.cos(angle) * 2.0
      y = Math.sin(angle) * 2.0
      z = (Math.random() - 0.5) * 0.4
    } else if (i < 12) {
      // Hexagon 2 vertices
      const angle = ((i - 6) / 6) * Math.PI * 2 + Math.PI / 6
      x = Math.cos(angle) * 2.6
      y = Math.sin(angle) * 2.6
      z = (Math.random() - 0.5) * 0.6
    } else {
      // Floating peripheral nodes
      const angle = (i / count) * Math.PI * 2
      const radius = 1.2 + Math.random() * 1.8
      x = Math.cos(angle) * radius
      y = Math.sin(angle) * radius
      z = (Math.random() - 0.5) * 1.5
    }

    initialPositions.push({ x, y, z, offset: Math.random() * Math.PI * 2 })
    dummy.position.set(x, y, z)
    dummy.updateMatrix()
    instancedMesh.setMatrixAt(i, dummy.matrix)
  }

  instancedMesh.instanceMatrix.needsUpdate = true
  group.add(instancedMesh)

  group.userData = {
    instancedMesh,
    initialPositions,
    positions: initialPositions.map((p) => new THREE.Vector3(p.x, p.y, p.z)),
    update: (time) => {
      for (let i = 0; i < count; i++) {
        const p = initialPositions[i]
        const yOffset = Math.sin(time * 1.5 + p.offset) * 0.08
        const xOffset = Math.cos(time * 1.2 + p.offset) * 0.05
        dummy.position.set(p.x + xOffset, p.y + yOffset, p.z)
        dummy.updateMatrix()
        instancedMesh.setMatrixAt(i, dummy.matrix)
      }
      instancedMesh.instanceMatrix.needsUpdate = true
    },
    dispose: () => {
      nodeGeom.dispose()
      nodeMat.dispose()
    },
  }

  return group
}
