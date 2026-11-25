export default function SceneFallback() {
  return (
    <div
      className="scene-fallback-container"
      style={{
        width: '100%',
        height: '100%',
        minHeight: '440px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
      aria-label="Interactive 3D Engineering Core Fallback"
    >
      <svg
        viewBox="0 0 400 400"
        style={{ width: '80%', maxWidth: '380px', height: 'auto', filter: 'drop-shadow(0 10px 30px rgba(70,92,255,0.2))' }}
      >
        <defs>
          <linearGradient id="fallbackHexGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#465CFF" />
            <stop offset="100%" stopColor="#8055E8" />
          </linearGradient>
          <linearGradient id="fallbackMetalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C8D2DC" />
            <stop offset="100%" stopColor="#8C9AA8" />
          </linearGradient>
        </defs>

        {/* Outer Hexagon Ring */}
        <polygon
          points="200,40 338,120 338,280 200,360 62,280 62,120"
          fill="none"
          stroke="url(#fallbackMetalGrad)"
          strokeWidth="3"
          strokeDasharray="8 4"
          opacity="0.7"
        />

        {/* Mid Hexagon Ring */}
        <polygon
          points="200,75 308,137 308,263 200,325 92,263 92,137"
          fill="rgba(242, 240, 255, 0.6)"
          stroke="url(#fallbackHexGrad)"
          strokeWidth="2.5"
        />

        {/* Inner Core Hexagon */}
        <polygon
          points="200,120 269,160 269,240 200,280 131,240 131,160"
          fill="rgba(70, 92, 255, 0.08)"
          stroke="#465CFF"
          strokeWidth="2"
        />

        {/* Central Core Sphere */}
        <circle cx="200" cy="200" r="28" fill="#FF684A" opacity="0.9" />
        <circle cx="200" cy="200" r="14" fill="#FFFFFF" opacity="0.95" />

        {/* Connection Circuit Lines */}
        <line x1="200" y1="120" x2="200" y2="75" stroke="#465CFF" strokeWidth="2" />
        <line x1="269" y1="160" x2="308" y2="137" stroke="#465CFF" strokeWidth="2" />
        <line x1="269" y1="240" x2="308" y2="263" stroke="#465CFF" strokeWidth="2" />
        <line x1="200" y1="280" x2="200" y2="325" stroke="#465CFF" strokeWidth="2" />
        <line x1="131" y1="240" x2="92" y2="263" stroke="#465CFF" strokeWidth="2" />
        <line x1="131" y1="160" x2="92" y2="137" stroke="#465CFF" strokeWidth="2" />

        {/* Glowing Nodes */}
        <circle cx="200" cy="75" r="5" fill="#FF684A" />
        <circle cx="308" cy="137" r="5" fill="#FF684A" />
        <circle cx="308" cy="263" r="5" fill="#FF684A" />
        <circle cx="200" cy="325" r="5" fill="#FF684A" />
        <circle cx="92" cy="263" r="5" fill="#FF684A" />
        <circle cx="92" cy="137" r="5" fill="#FF684A" />
      </svg>
    </div>
  )
}
