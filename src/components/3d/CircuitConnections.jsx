import * as THREE from 'three'

/**
 * Creates fine 3D circuit line connections linking the core to surrounding nodes.
 * Rendered in Electric Blue for Palette A.
 */
export function createCircuitConnections(nodePositions = []) {
  const group = new THREE.Group()

  const linePoints = []
  const center = new THREE.Vector3(0, 0, 0)

  // Connect center to primary nodes
  for (let i = 0; i < Math.min(nodePositions.length, 12); i++) {
    linePoints.push(center.clone())
    linePoints.push(nodePositions[i].clone())

    // Connect adjacent nodes around hexagon
    if (i < 6) {
      const nextIdx = (i + 1) % 6
      linePoints.push(nodePositions[i].clone())
      linePoints.push(nodePositions[nextIdx].clone())
    }
  }

  const geometry = new THREE.BufferGeometry().setFromPoints(linePoints)
  const material = new THREE.LineBasicMaterial({
    color: 0x465CFF,
    transparent: true,
    opacity: 0.35,
  })

  const lines = new THREE.LineSegments(geometry, material)
  group.add(lines)

  group.userData = {
    lines,
    geometry,
    material,
    update: (time) => {
      material.opacity = 0.25 + Math.sin(time * 2) * 0.12
    },
    dispose: () => {
      geometry.dispose()
      material.dispose()
    },
  }

  return group
}
