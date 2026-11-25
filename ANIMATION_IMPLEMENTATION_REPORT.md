# Next Gen Crafter Technologies — Global Animation System & 3D Implementation Report

**Company:** Next Gen Crafter Technologies  
**Website:** [https://nextgencrafter.in/](https://nextgencrafter.in/)  
**Visual Standard:** Palette A (Electric Blue `#465CFF` + Violet `#8055E8` + Coral `#FF684A`)  
**Design Principle:** High-performance, purposeful motion with strict accessibility & reduced-motion respect  

---

## 1. Global Motion Architecture

The Next Gen Crafter animation system follows an engineered approach: motion is purposeful, provides spatial hierarchy, and guides user focus toward primary conversion goals without causing visual fatigue or frame drops.

### Timing Tokens & Physics
- **Hero Text Entrance:** `800ms` cubic-bezier (`0.16, 1, 0.3, 1`)
- **Section Reveals:** `600ms` ease-out via `IntersectionObserver` (`RevealOnScroll.jsx`)
- **Card Stagger Delay:** `100ms` interval per column
- **Interactive Button Hover:** `250ms–350ms` cubic-bezier
- **Portfolio & 3D Tilt:** `450ms` transform slerp

---

## 2. Interactive 3D Engineering Object (`HeroScene.jsx`)

### 2.1 Architecture & Geometry
- **Renderer:** Three.js `WebGLRenderer` configured with `alpha: true`, `antialias: true`, `ACESFilmicToneMapping`, and high-performance pixel ratio capping (`Math.min(window.devicePixelRatio, 2)`).
- **Composite Layers:**
  1. **Hexagonal Outer Rings (`HexagonStructure.jsx`):** Metallic Electric Blue (`0x465CFF`) outer torus ring and Violet (`0x8055E8`) mid torus ring rotated in counter-balanced orbits.
  2. **Silver Components:** Inner metallic regular hexagon (`0xC8D2DC`) with high metalness (`0.9`) and low roughness (`0.2`).
  3. **Engineering Core (`EngineeringCore.jsx`):** Graphite-silver central icosahedron (`0x8C9AA8`) enclosed by a faceted violet wireframe cage (`0x8055E8`) with subtle breathing scale oscillations.
  4. **Glowing Connection Nodes (`FloatingNodes.jsx`):** 24 instanced spheres in high-contrast Coral (`0xFF684A`) with emissive intensity `1.2`.
  5. **Circuit Connection Bus (`CircuitConnections.jsx`):** Fine dynamic line segments in Electric Blue (`0x465CFF`) with pulsing opacity.

### 2.2 Interactive Physics & Mouse Parallax
- Smooth spherical linear interpolation (slerp) calculates mouse coordinates (`targetRotationX`, `targetRotationY`) using passive event listeners.
- Idle animation maintains gentle floating translation (`Math.sin(elapsedTime * 0.8) * 0.12`).

### 2.3 Fallback & Performance Guard
- Asynchronously code-split with `React.lazy` and wrapped in `<Suspense fallback={<SceneFallback />}>`.
- SVG fallback provides instant visual rendering matching the exact geometry and palette while WebGL compiles.
- Automatic WebGL context detection falls back gracefully on low-end or unsupported hardware.

---

## 3. Micro-Interactions & Component Motion

### 3.1 3D Perspective Service Cards (`ServiceCards3D.jsx`)
- Preserves 3D perspective (`perspective: 1200px`, `transform-style: preserve-3d`).
- Hover triggers smooth card elevation (`translateY(-8px) rotateX(3deg) rotateY(-2deg)`) and glows in Electric Blue.
- Individual visual stages:
  - **Web Development:** Layered floating browser window with 3D translation on hover.
  - **Software Development:** Central API hub with orbiting satellite nodes and rotating pulse tracks.
  - **Digital Growth:** Animated metric bars with coral peak and floating green ROI pill.

### 3.2 Technology Orbit (`TechnologyOrbit.jsx`)
- Desktop features an interactive orbital stage with dual elliptical dashed tracks (`rotateX(65deg)`).
- Central white engineering core with pulsing beacon.
- Node pills orbit and highlight on hover, updating the active technology description in real time.
- Smooth fallback to responsive 2-column card grid on mobile and tablet screens (`< 900px`).

### 3.3 Final CTA Atmospheric Rings
- Section 14 features concentric 3D dashed rings spinning in opposite directions (`ctaRingSpin 35s`, `ctaRingSpinReverse 50s`) set on an Electric Blue + Violet gradient.

---

## 4. Accessibility & Prefers-Reduced-Motion

- The entire motion suite queries `window.matchMedia('(prefers-reduced-motion: reduce)')`.
- When active:
  - 3D parallax listeners are disabled.
  - Continuous rotations are halted.
  - Scroll reveals snap directly into final state (`opacity: 1`, `transform: none`).
  - All content remains 100% accessible and functional without any animation dependencies.
