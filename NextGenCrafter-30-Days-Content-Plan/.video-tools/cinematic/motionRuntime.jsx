import React, { createContext, useContext } from 'react'

const FrameContext = createContext({ frame: 0, fps: 30, width: 1080, height: 1920 })

export const FrameProvider = ({ frame, fps = 30, width = 1080, height = 1920, children }) => (
  <FrameContext.Provider value={{ frame, fps, width, height }}>{children}</FrameContext.Provider>
)

export const useCurrentFrame = () => useContext(FrameContext).frame
export const useVideoConfig = () => {
  const ctx = useContext(FrameContext)
  return { fps: ctx.fps, width: ctx.width, height: ctx.height }
}

export function interpolate(input, inputRange, outputRange, options = {}) {
  const { extrapolateLeft = 'extend', extrapolateRight = 'extend' } = options
  if (inputRange.length < 2) return outputRange[0]
  let val = input
  if (val <= inputRange[0]) {
    if (extrapolateLeft === 'clamp') return outputRange[0]
  }
  if (val >= inputRange[inputRange.length - 1]) {
    if (extrapolateRight === 'clamp') return outputRange[outputRange.length - 1]
  }
  for (let i = 0; i < inputRange.length - 1; i++) {
    const a = inputRange[i]
    const b = inputRange[i + 1]
    if (val >= a && val <= b) {
      const t = (val - a) / (b - a || 1)
      return outputRange[i] + t * (outputRange[i + 1] - outputRange[i])
    }
  }
  if (val < inputRange[0]) {
    const t = (val - inputRange[0]) / (inputRange[1] - inputRange[0] || 1)
    return outputRange[0] + t * (outputRange[1] - outputRange[0])
  }
  const n = inputRange.length - 1
  const t = (val - inputRange[n - 1]) / (inputRange[n] - inputRange[n - 1] || 1)
  return outputRange[n - 1] + t * (outputRange[n] - outputRange[n - 1])
}

export function spring({ frame, fps = 30, config = {} }) {
  if (frame <= 0) return 0
  const { damping = 14, stiffness = 120, mass = 1 } = config
  const t = frame / fps
  const w0 = Math.sqrt(stiffness / mass)
  const zeta = damping / (2 * Math.sqrt(stiffness * mass))
  if (zeta < 1) {
    const wd = w0 * Math.sqrt(1 - zeta * zeta)
    const val = 1 - Math.exp(-zeta * w0 * t) * (Math.cos(wd * t) + ((zeta * w0) / wd) * Math.sin(wd * t))
    return Math.max(0, Math.min(1.15, val))
  }
  const val = 1 - Math.exp(-w0 * t) * (1 + w0 * t)
  return Math.max(0, Math.min(1, val))
}

export const AbsoluteFill = ({ style = {}, children }) => (
  <div
    style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      ...style,
    }}
  >
    {children}
  </div>
)

export const Sequence = ({ from = 0, durationInFrames = Infinity, children }) => {
  const parentFrame = useCurrentFrame()
  const cfg = useVideoConfig()
  if (parentFrame < from || parentFrame >= from + durationInFrames) return null
  return (
    <FrameProvider frame={parentFrame - from} fps={cfg.fps} width={cfg.width} height={cfg.height}>
      {children}
    </FrameProvider>
  )
}
