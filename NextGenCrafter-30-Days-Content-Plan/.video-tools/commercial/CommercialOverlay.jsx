import React from 'react'
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from '../cinematic/motionRuntime.jsx'

const BRAND = {
  blue: '#465CFF',
  violet: '#8055E8',
  coral: '#FF684A',
  dark: '#131629',
  slate: '#4B5568',
  bgLight: '#FAFBFF',
  green: '#10B981',
}

const SANS = 'Inter, "Segoe UI", Arial, sans-serif'
const MONO = 'Consolas, "Courier New", monospace'

const KineticHeadline = ({ text, startFrame = 0, size = 66, color = '#FFFFFF', accent = BRAND.coral }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const words = text.split(' ')
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 14px', maxWidth: 940 }}>
      {words.map((w, i) => {
        const s = spring({ frame: frame - startFrame - i * 2.5, fps, config: { damping: 14, stiffness: 160 } })
        const y = interpolate(s, [0, 1], [32, 0])
        const op = Math.min(1, Math.max(0, s))
        const isKey = i === words.length - 1 || i === words.length - 2
        return (
          <span
            key={i}
            style={{
              fontFamily: SANS,
              fontWeight: 900,
              fontSize: size,
              lineHeight: 1.08,
              color: isKey ? accent : color,
              transform: `translateY(${y}px)`,
              opacity: op,
              letterSpacing: '-0.025em',
              textShadow: color === '#FFFFFF' ? '0 6px 28px rgba(0,0,0,0.55)' : 'none',
            }}
          >
            {w}
          </span>
        )
      })}
    </div>
  )
}

/* ACT 1: Full-bleed B-Roll #1 with Cinematic Vignette + Kinetic Hook */
const Act1Hook = ({ dayObj, cfg }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: 'transparent' }}>
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(15,23,42,0.78) 0%, rgba(15,23,42,0.28) 45%, rgba(15,23,42,0.84) 100%)',
        }}
      />
      <div style={{ position: 'absolute', top: 300, left: 68, right: 68 }}>
        <div
          style={{
            display: 'inline-block',
            padding: '8px 18px',
            borderRadius: 999,
            backgroundColor: 'rgba(70,92,255,0.28)',
            border: '1.5px solid rgba(147,197,253,0.55)',
            color: '#BFDBFE',
            fontFamily: MONO,
            fontWeight: 700,
            fontSize: 18,
            marginBottom: 22,
            letterSpacing: '0.08em',
          }}
        >
          {cfg.eyebrow}
        </div>
        <KineticHeadline text={dayObj.hook.replace(/["“”]/g, '')} size={66} />
      </div>
    </AbsoluteFill>
  )
}

/* ACT 2: Full-bleed B-Roll #2 with Animated Problem/Context Indicators */
const Act2Context = ({ cfg, duration }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const items = cfg.items.slice(0, 4)

  return (
    <AbsoluteFill style={{ backgroundColor: 'transparent' }}>
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(15,23,42,0.82) 0%, rgba(15,23,42,0.45) 50%, rgba(15,23,42,0.88) 100%)',
        }}
      />
      <div style={{ position: 'absolute', top: 240, left: 68, right: 68 }}>
        <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 700, color: '#FF9E8A', marginBottom: 10 }}>
          KEY INSIGHT
        </div>
        <div style={{ fontFamily: SANS, fontSize: 48, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.1 }}>
          {cfg.demoTitle}
        </div>
      </div>

      <div style={{ position: 'absolute', top: 430, left: 68, right: 68, display: 'flex', flexDirection: 'column', gap: 20 }}>
        {items.map((label, i) => {
          const s = spring({ frame: frame - 10 - i * 16, fps, config: { damping: 14, stiffness: 130 } })
          const slideX = interpolate(s, [0, 1], [-70, 0])
          return (
            <div
              key={i}
              style={{
                transform: `translateX(${slideX}px)`,
                opacity: Math.min(1, s),
                backgroundColor: 'rgba(15, 23, 42, 0.78)',
                border: '1.5px solid rgba(255,255,255,0.2)',
                borderRadius: 22,
                padding: '22px 28px',
                display: 'flex',
                alignItems: 'center',
                gap: 18,
                boxShadow: '0 14px 36px rgba(0,0,0,0.35)',
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 21,
                  background: `linear-gradient(135deg, ${BRAND.blue}, ${BRAND.violet})`,
                  color: '#FFF',
                  fontFamily: MONO,
                  fontWeight: 800,
                  fontSize: 20,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                0{i + 1}
              </div>
              <span style={{ fontFamily: SANS, fontWeight: 700, fontSize: 28, color: '#FFFFFF' }}>{label}</span>
            </div>
          )
        })}
      </div>
    </AbsoluteFill>
  )
}

/* ACT 3: Dedicated Interactive 3D / Browser / Code / Workflow Demonstration */
const Act3InteractiveDemo = ({ cfg, duration }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const p = Math.min(1, frame / Math.max(1, duration - 1))
  const rotY = interpolate(p, [0, 1], [-14, 10])
  const scrollY = interpolate(p, [0.1, 0.9], [0, -280], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  const enter = spring({ frame, fps, config: { damping: 15, stiffness: 100 } })

  // Responsive morph dimensions for responsive-morph
  const morphW = interpolate(p, [0, 0.45, 0.85, 1], [880, 620, 390, 390])
  const morphLabel = p < 0.42 ? 'DESKTOP 1440px' : p < 0.8 ? 'TABLET 768px' : 'MOBILE 390px'

  // Coding typing lines
  const codeLines = [
    'import { Hero, Services } from "./components";',
    'export default function BusinessSite() {',
    '  const [lead, setLead] = useState(null);',
    '  return <main className="fast-ui">',
    '    <Hero title="Craft. Create. Conquer." />',
    '    <WhatsAppCTA phone="+918838171655" />',
    '  </main>;',
    '}',
  ]
  const visibleLines = Math.max(1, Math.floor(p * (codeLines.length + 1)))

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 20% 20%, #1E293B 0%, #0F172A 65%, #020617 100%)',
      }}
    >
      <div style={{ position: 'absolute', top: 210, left: 68, right: 68 }}>
        <div style={{ fontFamily: MONO, fontSize: 18, fontWeight: 700, color: '#60A5FA', marginBottom: 8 }}>
          LIVE SYSTEM DEMONSTRATION
        </div>
        <div style={{ fontFamily: SANS, fontSize: 44, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.12 }}>
          {cfg.demoTitle}
        </div>
      </div>

      {/* Specialized Interactive Visual Stage */}
      <div
        style={{
          position: 'absolute',
          top: 375,
          left: 64,
          width: 952,
          height: 920,
          perspective: 1400,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {cfg.demoType === 'coding-doc' ? (
          <div
            style={{
              width: 920,
              backgroundColor: '#0B1120',
              borderRadius: 28,
              border: '2px solid #334155',
              padding: 30,
              boxSizing: 'border-box',
              boxShadow: '0 30px 80px rgba(0,0,0,0.6)',
              transform: `scale(${enter}) rotateY(${rotY * 0.6}deg)`,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 22, borderBottom: '1px solid #1E293B', paddingBottom: 14 }}>
              <span style={{ fontFamily: MONO, fontSize: 18, color: '#94A3B8' }}>src/App.jsx — VS Code</span>
              <span style={{ fontFamily: MONO, fontSize: 18, color: BRAND.green }}>● LIVE PREVIEW</span>
            </div>
            {codeLines.slice(0, visibleLines).map((line, i) => (
              <div key={i} style={{ fontFamily: MONO, fontSize: 22, color: i % 2 === 0 ? '#93C5FD' : '#E2E8F0', lineHeight: 1.75 }}>
                <span style={{ color: '#475569', marginRight: 16 }}>{i + 1}</span>
                {line}
              </div>
            ))}
            <div
              style={{
                marginTop: 28,
                backgroundColor: '#FFFFFF',
                borderRadius: 18,
                padding: 24,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 24, color: BRAND.dark }}>Production Build Ready</div>
                <div style={{ fontFamily: MONO, fontSize: 16, color: BRAND.blue }}>Lighthouse 98/100 • React + Vite</div>
              </div>
              <div style={{ backgroundColor: BRAND.blue, color: '#FFF', padding: '12px 24px', borderRadius: 999, fontFamily: SANS, fontWeight: 800, fontSize: 18 }}>
                Deployed ✓
              </div>
            </div>
          </div>
        ) : cfg.demoType === 'responsive-morph' ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 700, color: BRAND.coral }}>{morphLabel}</div>
            <div
              style={{
                width: morphW,
                height: 700,
                backgroundColor: '#FFFFFF',
                borderRadius: 34,
                border: '8px solid #334155',
                padding: 24,
                boxSizing: 'border-box',
                overflow: 'hidden',
                boxShadow: '0 32px 80px rgba(0,0,0,0.55)',
              }}
            >
              <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 28, color: BRAND.dark, marginBottom: 16 }}>
                Responsive Business UI
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: morphW > 500 ? '1fr 1fr' : '1fr', gap: 16 }}>
                {cfg.items.map((it, i) => (
                  <div key={i} style={{ backgroundColor: '#F1F5F9', borderRadius: 16, padding: 20 }}>
                    <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 20, color: BRAND.dark }}>{it}</div>
                    <div style={{ fontFamily: SANS, fontSize: 15, color: BRAND.slate, marginTop: 6 }}>Fluid layout adapts automatically.</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : cfg.demoType === 'automation-flow' || cfg.demoType === 'dns-network' || cfg.demoType === 'crm-saas' ? (
          <div style={{ width: 900, display: 'flex', flexDirection: 'column', gap: 22 }}>
            {cfg.items.map((node, i) => {
              const active = Math.floor(p * cfg.items.length) >= i
              const s = spring({ frame: frame - i * 16, fps, config: { damping: 14, stiffness: 120 } })
              return (
                <div
                  key={i}
                  style={{
                    transform: `scale(${Math.min(1.04, s)})`,
                    opacity: Math.min(1, s),
                    backgroundColor: active ? 'rgba(70,92,255,0.22)' : 'rgba(255,255,255,0.06)',
                    border: `2px solid ${active ? BRAND.blue : 'rgba(255,255,255,0.16)'}`,
                    borderRadius: 24,
                    padding: '28px 32px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 24,
                        backgroundColor: active ? BRAND.green : '#334155',
                        color: '#FFF',
                        fontFamily: MONO,
                        fontWeight: 800,
                        fontSize: 22,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {active ? '✓' : i + 1}
                    </div>
                    <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 30, color: '#FFFFFF' }}>{node}</span>
                  </div>
                  <span style={{ fontFamily: MONO, fontSize: 17, color: active ? '#6EE7B7' : '#94A3B8' }}>
                    {active ? 'ACTIVE' : 'QUEUED'}
                  </span>
                </div>
              )
            })}
          </div>
        ) : (
          /* Default 3D Rotating Browser / Website / Portfolio / Ecommerce / Audit Demo */
          <div
            style={{
              width: 880,
              transform: `scale(${enter}) rotateY(${rotY}deg) rotateX(6deg)`,
              backgroundColor: '#0F172A',
              borderRadius: 28,
              padding: 16,
              border: '3px solid #334155',
              boxShadow: '0 36px 90px rgba(0,0,0,0.65)',
            }}
          >
            <div style={{ backgroundColor: '#F1F5F9', borderRadius: '14px 14px 0 0', padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#EF4444' }} />
              <div style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#F59E0B' }} />
              <div style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#10B981' }} />
              <div style={{ marginLeft: 14, flex: 1, backgroundColor: '#FFF', borderRadius: 999, padding: '6px 16px', fontFamily: MONO, fontSize: 15, color: BRAND.slate }}>
                https://nextgencrafter.in/demo
              </div>
            </div>
            <div style={{ height: 640, backgroundColor: '#FFFFFF', borderRadius: '0 0 14px 14px', overflow: 'hidden', padding: 28, boxSizing: 'border-box' }}>
              <div style={{ transform: `translateY(${scrollY}px)` }}>
                <div style={{ background: 'linear-gradient(135deg, #EEF2FF 0%, #F5F3FF 100%)', borderRadius: 22, padding: 28, marginBottom: 24 }}>
                  <div style={{ fontFamily: MONO, fontSize: 15, fontWeight: 700, color: BRAND.blue, marginBottom: 8 }}>{cfg.eyebrow}</div>
                  <div style={{ fontFamily: SANS, fontSize: 36, fontWeight: 900, color: BRAND.dark, marginBottom: 10 }}>{cfg.demoTitle}</div>
                  <div style={{ fontFamily: SANS, fontSize: 20, color: BRAND.slate }}>Engineered by Next Gen Crafter Technologies</div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
                  {cfg.items.map((item, idx) => (
                    <div key={idx} style={{ backgroundColor: '#F8FAFC', border: '1.5px solid #E2E8F0', borderRadius: 18, padding: 22 }}>
                      <div style={{ fontFamily: MONO, fontSize: 14, color: BRAND.blue, fontWeight: 700, marginBottom: 8 }}>MODULE 0{idx + 1}</div>
                      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 22, color: BRAND.dark }}>{item}</div>
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    marginTop: 22,
                    background: `linear-gradient(135deg, ${BRAND.blue}, ${BRAND.violet})`,
                    borderRadius: 18,
                    padding: '22px 26px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    color: '#FFFFFF',
                  }}
                >
                  <div>
                    <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 22 }}>Ready to Upgrade Your Digital Presence?</div>
                    <div style={{ fontFamily: MONO, fontSize: 14, opacity: 0.9, marginTop: 4 }}>nextgencrafter.in • +91 88381 71655</div>
                  </div>
                  <div style={{ backgroundColor: '#FFFFFF', color: BRAND.blue, padding: '10px 20px', borderRadius: 999, fontFamily: SANS, fontWeight: 800, fontSize: 16 }}>
                    Get Quote →
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  )
}

/* ACT 4: Full-bleed B-Roll #3 with Business Outcome & CTA Lead */
const Act4Outcome = ({ dayObj }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const s = spring({ frame: frame - 8, fps, config: { damping: 14, stiffness: 120 } })
  return (
    <AbsoluteFill style={{ backgroundColor: 'transparent' }}>
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(15,23,42,0.8) 0%, rgba(15,23,42,0.35) 50%, rgba(15,23,42,0.88) 100%)',
        }}
      />
      <div style={{ position: 'absolute', top: 380, left: 68, right: 68, transform: `scale(${s})`, opacity: Math.min(1, s) }}>
        <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 700, color: '#34D399', marginBottom: 12 }}>
          BUILT FOR REAL GROWTH
        </div>
        <div style={{ fontFamily: SANS, fontSize: 56, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.1, textShadow: '0 6px 24px rgba(0,0,0,0.5)' }}>
          {dayObj.cta.replace(/["“”]/g, '')}
        </div>
      </div>
    </AbsoluteFill>
  )
}

/* ACT 5: Concise 4s Animated Logo Reveal Outro */
const Act5BrandOutro = ({ logoDataUri }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const logoSpring = spring({ frame: frame - 4, fps, config: { damping: 12, stiffness: 115 } })
  const textSpring = spring({ frame: frame - 22, fps, config: { damping: 14, stiffness: 130 } })

  return (
    <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 35%, #EDE9FE 0%, #EDF3FF 55%, #FAFBFF 100%)' }}>
      <div
        style={{
          position: 'absolute',
          top: 420,
          left: 380,
          width: 320,
          height: 320,
          borderRadius: 64,
          backgroundColor: '#FFFFFF',
          boxShadow: '0 30px 80px rgba(70,92,255,0.2)',
          border: '2px solid #E5E7F2',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${logoSpring})`,
        }}
      >
        <img src={logoDataUri} style={{ width: 230, height: 230, objectFit: 'contain' }} />
      </div>

      <div
        style={{
          position: 'absolute',
          top: 785,
          left: 64,
          right: 64,
          textAlign: 'center',
          opacity: Math.min(1, textSpring),
          transform: `translateY(${interpolate(textSpring, [0, 1], [24, 0])}px)`,
        }}
      >
        <div style={{ fontFamily: SANS, fontSize: 48, fontWeight: 900, color: BRAND.dark }}>NEXT GEN CRAFTER</div>
        <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 700, color: BRAND.blue, letterSpacing: '0.2em', marginTop: 8 }}>
          CRAFT. CREATE. CONQUER.
        </div>
        <div
          style={{
            marginTop: 38,
            display: 'inline-block',
            background: `linear-gradient(135deg, ${BRAND.blue}, ${BRAND.violet})`,
            color: '#FFFFFF',
            padding: '18px 46px',
            borderRadius: 999,
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: 30,
            boxShadow: '0 16px 40px rgba(70,92,255,0.3)',
          }}
        >
          nextgencrafter.in • +91 88381 71655
        </div>
      </div>
    </AbsoluteFill>
  )
}

export const CommercialOverlay = ({ dayObj, cfg, actFrames, totalFrames, iconDataUri, logoDataUri }) => {
  const frame = useCurrentFrame()
  const [f1, f2, f3, f4, f5] = actFrames

  // Map frame to current narration sentence cleanly
  const sceneIdx = Math.min(
    dayObj.scenes.length - 1,
    Math.floor((frame / Math.max(1, totalFrames)) * dayObj.scenes.length)
  )
  const subtitleText = dayObj.scenes[sceneIdx]?.narration || ''

  return (
    <AbsoluteFill style={{ backgroundColor: 'transparent', width: 1080, height: 1920, overflow: 'hidden' }}>
      <Sequence from={0} durationInFrames={f1}>
        <Act1Hook dayObj={dayObj} cfg={cfg} />
      </Sequence>
      <Sequence from={f1} durationInFrames={f2 - f1}>
        <Act2Context cfg={cfg} duration={f2 - f1} />
      </Sequence>
      <Sequence from={f2} durationInFrames={f3 - f2}>
        <Act3InteractiveDemo cfg={cfg} duration={f3 - f2} />
      </Sequence>
      <Sequence from={f3} durationInFrames={f4 - f3}>
        <Act4Outcome dayObj={dayObj} />
      </Sequence>
      <Sequence from={f4} durationInFrames={f5 - f4}>
        <Act5BrandOutro logoDataUri={logoDataUri} />
      </Sequence>

      {/* Subtle Commercial Watermark (Top-Left Safe Zone, No Boxy Header) */}
      <div
        style={{
          position: 'absolute',
          top: 112,
          left: 64,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          backgroundColor: 'rgba(15,23,42,0.55)',
          padding: '8px 18px 8px 10px',
          borderRadius: 999,
          border: '1px solid rgba(255,255,255,0.18)',
        }}
      >
        <img src={iconDataUri} style={{ width: 34, height: 34, objectFit: 'contain', borderRadius: 17 }} />
        <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 16, color: '#FFFFFF' }}>nextgencrafter.in</span>
      </div>

      {/* Clean Lower-Third Commercial Subtitles (Safe Zone Y=1380..1490) */}
      <div
        style={{
          position: 'absolute',
          top: 1380,
          left: 64,
          width: 952,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.84)',
            borderRadius: 20,
            padding: '16px 28px',
            textAlign: 'center',
            boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
          }}
        >
          <span style={{ fontFamily: SANS, fontWeight: 700, fontSize: 27, lineHeight: 1.35, color: '#FFFFFF' }}>
            {subtitleText}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  )
}
