import React from 'react'
import {
  AbsoluteFill,
  Audio,
  Img,
  Video,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion'

const BRAND = {
  blue: '#465CFF',
  violet: '#8055E8',
  coral: '#FF684A',
  dark: '#131629',
  slate: '#4B5568',
  bgLight: '#FAFBFF',
  surface: '#FFFFFF',
  lavender: '#F2F0FF',
  green: '#10B981',
}

const FONT_SANS = 'Inter, "Segoe UI", Arial, sans-serif'
const FONT_MONO = 'Consolas, "Courier New", monospace'

const SCENES = [
  {
    id: 1,
    start: 0,
    end: 312,
    tag: '01 / THE HOOK',
    narration:
      'Still running your entire business through Instagram? Relying only on social feeds limits how serious buyers discover and trust you.',
  },
  {
    id: 2,
    start: 312,
    end: 636,
    tag: '02 / THE PROBLEM',
    narration:
      'Every day, customers across Coimbatore and Chennai search Google for your exact service. Without a website, they land on your competitors.',
  },
  {
    id: 3,
    start: 636,
    end: 885,
    tag: '03 / THE SOLUTION',
    narration:
      'A custom-engineered website gives your company an owned digital headquarters that works twenty-four seven.',
  },
  {
    id: 4,
    start: 885,
    end: 1143,
    tag: '04 / CAPABILITIES',
    narration:
      'Present your services, showcase your portfolio, and answer buyer questions before they even pick up the phone.',
  },
  {
    id: 5,
    start: 1143,
    end: 1350,
    tag: '05 / LEAD CAPTURE',
    narration:
      'Turn casual visitors into qualified enquiries routed directly to your WhatsApp and email.',
  },
  {
    id: 6,
    start: 1350,
    end: 1665,
    tag: '06 / NEXT GEN CRAFTER',
    narration:
      'Build your digital presence with Next Gen Crafter Technologies. Visit nextgencrafter.in or message us on WhatsApp.',
  },
]

const KineticWords = ({ text, startFrame, color = '#FFFFFF', size = 64, lineHeight = 1.12, maxWidth = 920 }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const words = text.split(' ')
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '14px 16px',
        maxWidth,
        alignItems: 'center',
      }}
    >
      {words.map((word, idx) => {
        const s = spring({
          frame: frame - startFrame - idx * 3,
          fps,
          config: { damping: 14, stiffness: 150 },
        })
        const y = interpolate(s, [0, 1], [36, 0])
        const op = interpolate(s, [0, 0.5, 1], [0, 0.8, 1])
        const isAccent =
          word.toLowerCase().includes('instagram') ||
          word.toLowerCase().includes('website') ||
          word.toLowerCase().includes('google') ||
          word.toLowerCase().includes('24/7') ||
          word.toLowerCase().includes('whatsapp')
        return (
          <span
            key={idx}
            style={{
              display: 'inline-block',
              fontFamily: FONT_SANS,
              fontWeight: 900,
              fontSize: size,
              lineHeight,
              color: isAccent ? BRAND.coral : color,
              transform: `translateY(${y}px)`,
              opacity: op,
              letterSpacing: '-0.02em',
            }}
          >
            {word}
          </span>
        )
      })}
    </div>
  )
}

/* ---------------- ACT 1: HOOK (Real Smartphone B-Roll + Dolly In + Floating Social Badges) ---------------- */
const Act1Hook = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const scale = interpolate(frame, [0, 312], [1.04, 1.18])
  const panX = interpolate(frame, [0, 312], [0, -28])

  const badges = [
    { label: 'DM: "Price please?"', x: 640, y: 860, delay: 20, color: '#FF684A' },
    { label: 'Link buried in bio...', x: 110, y: 980, delay: 45, color: '#8055E8' },
    { label: 'Algorithm reach: -42%', x: 520, y: 1120, delay: 70, color: '#EF4444' },
  ]

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${scale}) translateX(${panX}px)`,
        }}
      >
        <Video
          src={staticFile('broll/smartphone-scroll.mp4')}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Cinematic vignette & readability gradient */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(19,22,41,0.82) 0%, rgba(19,22,41,0.38) 45%, rgba(19,22,41,0.88) 100%)',
        }}
      />

      {/* Kinetic Hook Headline */}
      <div style={{ position: 'absolute', top: 270, left: 68, right: 68 }}>
        <div
          style={{
            display: 'inline-block',
            padding: '10px 22px',
            borderRadius: 999,
            backgroundColor: 'rgba(255,104,74,0.18)',
            border: '1.5px solid rgba(255,104,74,0.65)',
            color: '#FF9E8A',
            fontFamily: FONT_MONO,
            fontWeight: 700,
            fontSize: 20,
            marginBottom: 24,
            letterSpacing: '0.06em',
          }}
        >
          REALITY CHECK • BUSINESS OWNERS
        </div>
        <KineticWords text="Still running your entire business on Instagram?" startFrame={6} size={66} />
      </div>

      {/* Floating Parallax Notification Badges */}
      {badges.map((b, i) => {
        const s = spring({ frame: frame - b.delay, fps, config: { damping: 12, stiffness: 120 } })
        const floatY = Math.sin((frame + i * 20) * 0.08) * 8
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: b.x,
              top: b.y + floatY,
              transform: `scale(${s})`,
              opacity: s,
              backgroundColor: 'rgba(19, 22, 41, 0.88)',
              backdropFilter: 'blur(12px)',
              border: `2px solid ${b.color}`,
              borderRadius: 20,
              padding: '16px 24px',
              boxShadow: '0 16px 40px rgba(0,0,0,0.45)',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: b.color }} />
            <span style={{ fontFamily: FONT_SANS, fontWeight: 700, fontSize: 24, color: '#FFFFFF' }}>{b.label}</span>
          </div>
        )
      })}
    </AbsoluteFill>
  )
}

/* ---------------- ACT 2: THE PROBLEM (Business B-Roll + Google Search Miss + Problem Cards) ---------------- */
const Act2Problem = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 110 } })
  const bgScale = interpolate(frame, [0, 324], [1.14, 1.02])

  const typedQuery = 'best service near me in Chennai'
  const charCount = Math.min(typedQuery.length, Math.floor(interpolate(frame, [15, 95], [0, typedQuery.length], { extrapolateRight: 'clamp' })))
  const showResults = frame > 105

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.bgLight, overflow: 'hidden' }}>
      {/* Upper B-roll Cinema Strip */}
      <div
        style={{
          position: 'absolute',
          top: 230,
          left: 64,
          width: 952,
          height: 360,
          borderRadius: 32,
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(19,22,41,0.16)',
          transform: `translateY(${interpolate(enter, [0, 1], [60, 0])}px)`,
          opacity: enter,
        }}
      >
        <div style={{ width: '100%', height: '100%', transform: `scale(${bgScale})` }}>
          <Video
            src={staticFile('broll/business-meeting.mp4')}
            muted
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(19,22,41,0.1) 0%, rgba(19,22,41,0.78) 100%)',
          }}
        />
        <div style={{ position: 'absolute', bottom: 26, left: 32, right: 32 }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 18, color: '#93C5FD', fontWeight: 700, marginBottom: 6 }}>
            COIMBATORE • CHENNAI • TAMIL NADU
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 800, color: '#FFFFFF' }}>
            Buyers search Google before they trust.
          </div>
        </div>
      </div>

      {/* Animated Google Search Bar & Competitor Alert */}
      <div style={{ position: 'absolute', top: 625, left: 64, width: 952 }}>
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 24,
            padding: '22px 28px',
            border: '2px solid #E5E7F2',
            boxShadow: '0 14px 36px rgba(70,92,255,0.08)',
            display: 'flex',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              background: `linear-gradient(135deg, ${BRAND.blue}, ${BRAND.violet})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFF',
              fontWeight: 900,
              fontSize: 24,
              fontFamily: FONT_SANS,
            }}
          >
            G
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 600, color: BRAND.dark, flex: 1 }}>
            {typedQuery.slice(0, charCount)}
            <span style={{ opacity: frame % 20 < 10 ? 1 : 0, color: BRAND.blue }}>|</span>
          </div>
        </div>

        {/* Search Results Comparison */}
        {showResults && (
          <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
            {[
              {
                title: 'Competitor With Official Website',
                url: 'https://competitor-business.in',
                status: 'RANK #1 • CAPTURING LEADS',
                bad: false,
                delay: 110,
              },
              {
                title: 'Your Business (Instagram Only)',
                url: 'Not indexed on Google Search',
                status: 'INVISIBLE TO HIGH-INTENT BUYERS',
                bad: true,
                delay: 135,
              },
            ].map((item, idx) => {
              const s = spring({ frame: frame - item.delay, fps, config: { damping: 14, stiffness: 130 } })
              return (
                <div
                  key={idx}
                  style={{
                    transform: `translateX(${interpolate(s, [0, 1], [idx === 0 ? -60 : 60, 0])}px)`,
                    opacity: s,
                    backgroundColor: item.bad ? '#FFF5F3' : '#FFFFFF',
                    borderRadius: 24,
                    padding: '24px 28px',
                    border: `2px solid ${item.bad ? '#FECACA' : '#DBEAFE'}`,
                    boxShadow: '0 10px 30px rgba(19,22,41,0.06)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: item.bad ? '#DC2626' : BRAND.green }}>
                      {item.status}
                    </span>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 16, color: BRAND.slate }}>{item.url}</span>
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 30, fontWeight: 800, color: BRAND.dark }}>{item.title}</div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </AbsoluteFill>
  )
}

/* ---------------- ACT 3: 3D ROTATING LAPTOP + LIVE SCROLLING WEBSITE + DEV B-ROLL ---------------- */
const Act3Laptop3D = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const enter = spring({ frame, fps, config: { damping: 15, stiffness: 95 } })

  // Continuous 3D camera orbit
  const rotY = interpolate(frame, [0, 249], [-18, 12])
  const rotX = interpolate(frame, [0, 249], [10, 4])
  const floatY = Math.sin(frame * 0.06) * 10
  const pageScroll = interpolate(frame, [25, 220], [0, -340], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })

  // Animated cursor trajectory
  const cursorX = interpolate(frame, [20, 90, 140], [180, 560, 440], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  const cursorY = interpolate(frame, [20, 90, 140], [260, 145, 290], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  const isClicking = frame >= 88 && frame <= 98

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 80% 18%, #EDE9FE 0%, #EDF3FF 55%, #FAFBFF 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Headline */}
      <div style={{ position: 'absolute', top: 235, left: 64, right: 64 }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: BRAND.blue, marginBottom: 10 }}>
          CUSTOM REACT ENGINEERING
        </div>
        <div style={{ fontFamily: FONT_SANS, fontSize: 52, fontWeight: 900, color: BRAND.dark, lineHeight: 1.1 }}>
          Your Owned 24/7 Digital Headquarters
        </div>
      </div>

      {/* 3D Perspective Laptop Stage */}
      <div
        style={{
          position: 'absolute',
          top: 410,
          left: 64,
          width: 952,
          height: 600,
          perspective: 1400,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: 860,
            transform: `scale(${interpolate(enter, [0, 1], [0.82, 1])}) translateY(${floatY}px) rotateY(${rotY}deg) rotateX(${rotX}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Laptop Screen Bezel */}
          <div
            style={{
              backgroundColor: '#0F172A',
              borderRadius: '28px 28px 10px 10px',
              padding: 18,
              border: '3px solid #334155',
              boxShadow: '0 36px 80px rgba(19,22,41,0.32)',
            }}
          >
            {/* Browser Top Bar */}
            <div
              style={{
                backgroundColor: '#F1F5F9',
                borderRadius: '14px 14px 0 0',
                padding: '12px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                borderBottom: '1px solid #E2E8F0',
              }}
            >
              <div style={{ display: 'flex', gap: 7 }}>
                <div style={{ width: 11, height: 11, borderRadius: 6, backgroundColor: '#EF4444' }} />
                <div style={{ width: 11, height: 11, borderRadius: 6, backgroundColor: '#F59E0B' }} />
                <div style={{ width: 11, height: 11, borderRadius: 6, backgroundColor: '#10B981' }} />
              </div>
              <div
                style={{
                  marginLeft: 16,
                  flex: 1,
                  backgroundColor: '#FFFFFF',
                  borderRadius: 999,
                  padding: '6px 16px',
                  fontFamily: FONT_MONO,
                  fontSize: 15,
                  color: BRAND.slate,
                }}
              >
                🔒 https://yourbusiness.in
              </div>
            </div>

            {/* Live Scrolling Website Viewport */}
            <div
              style={{
                height: 430,
                backgroundColor: '#FFFFFF',
                borderRadius: '0 0 12px 12px',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <div style={{ transform: `translateY(${pageScroll}px)`, padding: 28 }}>
                {/* Mock Site Nav */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
                  <div style={{ fontFamily: FONT_SANS, fontWeight: 900, fontSize: 22, color: BRAND.dark }}>
                    APEX <span style={{ color: BRAND.blue }}>STUDIO</span>
                  </div>
                  <div
                    style={{
                      padding: '10px 20px',
                      borderRadius: 999,
                      backgroundColor: isClicking ? BRAND.coral : BRAND.blue,
                      color: '#FFF',
                      fontFamily: FONT_SANS,
                      fontWeight: 700,
                      fontSize: 16,
                      transform: isClicking ? 'scale(0.92)' : 'scale(1)',
                    }}
                  >
                    Get a Quote →
                  </div>
                </div>

                {/* Mock Site Hero */}
                <div
                  style={{
                    background: 'linear-gradient(135deg, #EEF2FF 0%, #F5F3FF 100%)',
                    borderRadius: 20,
                    padding: 28,
                    marginBottom: 24,
                  }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700, color: BRAND.blue, marginBottom: 8 }}>
                    TRUSTED DIGITAL PRESENCE
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 900, color: BRAND.dark, marginBottom: 12 }}>
                    Modern Web Solutions Built for Growth
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 18, color: BRAND.slate }}>
                    Fast mobile experience, Google SEO architecture, and instant WhatsApp enquiry routing.
                  </div>
                </div>

                {/* Mock Services Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
                  {['Services & Pricing', 'Verified Portfolio', 'Instant Enquiry'].map((card, i) => (
                    <div
                      key={i}
                      style={{
                        backgroundColor: '#F8FAFC',
                        border: '1.5px solid #E2E8F0',
                        borderRadius: 16,
                        padding: 20,
                      }}
                    >
                      <div style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: BRAND.lavender, marginBottom: 12 }} />
                      <div style={{ fontFamily: FONT_SANS, fontWeight: 800, fontSize: 18, color: BRAND.dark }}>{card}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Animated Cursor */}
              <div
                style={{
                  position: 'absolute',
                  left: cursorX,
                  top: cursorY,
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  backgroundColor: isClicking ? BRAND.coral : BRAND.dark,
                  border: '3px solid #FFFFFF',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                  transform: `scale(${isClicking ? 1.35 : 1})`,
                }}
              />
            </div>
          </div>

          {/* Laptop Metallic Base */}
          <div
            style={{
              height: 22,
              width: '108%',
              marginLeft: '-4%',
              background: 'linear-gradient(180deg, #CBD5E1 0%, #64748B 100%)',
              borderRadius: '0 0 18px 18px',
            }}
          />
        </div>
      </div>

      {/* Real-World Developer Coding B-Roll PiP Strip */}
      <div
        style={{
          position: 'absolute',
          top: 1030,
          left: 64,
          width: 952,
          height: 260,
          borderRadius: 28,
          overflow: 'hidden',
          border: '2px solid #FFFFFF',
          boxShadow: '0 20px 50px rgba(19,22,41,0.14)',
          display: 'flex',
          backgroundColor: BRAND.dark,
        }}
      >
        <div style={{ width: 460, height: '100%', overflow: 'hidden' }}>
          <Video
            src={staticFile('broll/developer-coding.mp4')}
            muted
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <div style={{ flex: 1, padding: '30px 32px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: BRAND.coral, marginBottom: 10 }}>
            BUILT FROM SCRATCH
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 800, color: '#FFFFFF', lineHeight: 1.25 }}>
            Clean React UI, fast load speeds &amp; mobile-first layout.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  )
}

/* ---------------- ACT 4: 3D MOBILE PHONE + PORTFOLIO & CAPABILITIES ---------------- */
const Act4Mobile3D = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 105 } })

  const phoneRotY = interpolate(frame, [0, 258], [22, -10])
  const phoneScroll = interpolate(frame, [20, 220], [0, -240], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })

  const pillars = [
    { title: 'Clear Service Pages', desc: 'Educate buyers before they call.', delay: 18 },
    { title: 'Interactive Portfolio', desc: 'Build immediate visual credibility.', delay: 42 },
    { title: 'Mobile-First Speed', desc: 'Smooth browsing on every screen.', delay: 66 },
  ]

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(160deg, #131629 0%, #1E2448 60%, #2B1F52 100%)',
        overflow: 'hidden',
      }}
    >
      <div style={{ position: 'absolute', top: 235, left: 64, right: 64 }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: '#93C5FD', marginBottom: 10 }}>
          CAPABILITIES &amp; BUYER TRUST
        </div>
        <div style={{ fontFamily: FONT_SANS, fontSize: 50, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.1 }}>
          Answer Every Question Before They Call
        </div>
      </div>

      {/* Left Column: 3D Smartphone */}
      <div style={{ position: 'absolute', top: 430, left: 64, width: 410, height: 820, perspective: 1200 }}>
        <div
          style={{
            width: 380,
            height: 760,
            backgroundColor: '#0F172A',
            borderRadius: 52,
            padding: 16,
            border: '4px solid #475569',
            boxShadow: '0 36px 80px rgba(0,0,0,0.55)',
            transform: `scale(${enter}) rotateY(${phoneRotY}deg)`,
          }}
        >
          {/* Dynamic Island */}
          <div style={{ width: 110, height: 24, borderRadius: 12, backgroundColor: '#020617', margin: '4px auto 12px' }} />

          <div style={{ height: 675, backgroundColor: BRAND.bgLight, borderRadius: 36, overflow: 'hidden', padding: 20 }}>
            <div style={{ transform: `translateY(${phoneScroll}px)` }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 700, color: BRAND.blue, marginBottom: 8 }}>
                MOBILE EXPERIENCE
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 900, color: BRAND.dark, marginBottom: 18 }}>
                Services Built For Real Buyers
              </div>
              {['Web Development', 'SEO & Local Maps', 'CRM & Automation', 'UI/UX Systems'].map((s, i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: 18,
                    padding: 18,
                    marginBottom: 14,
                    border: '1.5px solid #E2E8F0',
                  }}
                >
                  <div style={{ fontFamily: FONT_SANS, fontWeight: 800, fontSize: 20, color: BRAND.dark }}>{s}</div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 15, color: BRAND.slate, marginTop: 4 }}>
                    Clear scope, fast UI &amp; direct enquiry.
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Animated Capability Cards */}
      <div style={{ position: 'absolute', top: 465, left: 500, right: 64, display: 'flex', flexDirection: 'column', gap: 26 }}>
        {pillars.map((p, i) => {
          const s = spring({ frame: frame - p.delay, fps, config: { damping: 14, stiffness: 120 } })
          return (
            <div
              key={i}
              style={{
                transform: `translateX(${interpolate(s, [0, 1], [80, 0])}px)`,
                opacity: s,
                backgroundColor: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(12px)',
                border: '1.5px solid rgba(255,255,255,0.18)',
                borderRadius: 26,
                padding: '28px 26px',
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: BRAND.coral, marginBottom: 8 }}>
                0{i + 1} / ADVANTAGE
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 800, color: '#FFFFFF', marginBottom: 8 }}>
                {p.title}
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 21, color: '#CBD5E1', lineHeight: 1.35 }}>{p.desc}</div>
            </div>
          )
        })}
      </div>
    </AbsoluteFill>
  )
}

/* ---------------- ACT 5: LEAD CAPTURE & RESULT (Vertical B-Roll + Live Enquiry + WhatsApp Notification) ---------------- */
const Act5LeadCapture = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const scale = interpolate(frame, [0, 207], [1.0, 1.1])
  const formPop = spring({ frame: frame - 10, fps, config: { damping: 14, stiffness: 120 } })
  const waAlert = spring({ frame: frame - 105, fps, config: { damping: 11, stiffness: 150 } })

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${scale})` }}>
        <Video
          src={staticFile('broll/laptop-work.mp4')}
          loop
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, rgba(19,22,41,0.82) 0%, rgba(19,22,41,0.48) 50%, rgba(19,22,41,0.88) 100%)',
        }}
      />

      <div style={{ position: 'absolute', top: 245, left: 64, right: 64 }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: '#34D399', marginBottom: 10 }}>
          AUTOMATED LEAD ROUTING
        </div>
        <div style={{ fontFamily: FONT_SANS, fontSize: 52, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.1 }}>
          Turn Visitors Into Qualified Leads
        </div>
      </div>

      {/* Live Enquiry Form Card */}
      <div
        style={{
          position: 'absolute',
          top: 470,
          left: 84,
          width: 912,
          backgroundColor: 'rgba(255,255,255,0.96)',
          borderRadius: 32,
          padding: '34px 36px',
          boxShadow: '0 30px 70px rgba(0,0,0,0.45)',
          transform: `scale(${formPop})`,
        }}
      >
        <div style={{ fontFamily: FONT_SANS, fontWeight: 800, fontSize: 28, color: BRAND.dark, marginBottom: 20 }}>
          Project Enquiry Received
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginBottom: 20 }}>
          <div style={{ backgroundColor: '#F1F5F9', borderRadius: 16, padding: '16px 20px' }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: BRAND.slate }}>CLIENT NAME</div>
            <div style={{ fontFamily: FONT_SANS, fontWeight: 700, fontSize: 22, color: BRAND.dark, marginTop: 4 }}>
              Karthik R. • Coimbatore
            </div>
          </div>
          <div style={{ backgroundColor: '#F1F5F9', borderRadius: 16, padding: '16px 20px' }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: BRAND.slate }}>SERVICE NEEDED</div>
            <div style={{ fontFamily: FONT_SANS, fontWeight: 700, fontSize: 22, color: BRAND.blue, marginTop: 4 }}>
              Business Website + SEO
            </div>
          </div>
        </div>
        <div
          style={{
            background: `linear-gradient(90deg, ${BRAND.blue}, ${BRAND.violet})`,
            borderRadius: 18,
            padding: '18px 24px',
            textAlign: 'center',
            color: '#FFFFFF',
            fontFamily: FONT_SANS,
            fontWeight: 800,
            fontSize: 24,
          }}
        >
          ✓ Synced to CRM &amp; WhatsApp
        </div>
      </div>

      {/* WhatsApp Notification Pop */}
      <div
        style={{
          position: 'absolute',
          top: 865,
          left: 84,
          width: 912,
          backgroundColor: '#064E3B',
          border: '2px solid #34D399',
          borderRadius: 28,
          padding: '26px 32px',
          boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
          transform: `translateY(${interpolate(waAlert, [0, 1], [60, 0])}px) scale(${waAlert})`,
          opacity: waAlert,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: '#6EE7B7', marginBottom: 6 }}>
            INSTANT WHATSAPP ALERT • 24/7
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 800, color: '#FFFFFF' }}>
            New Website Lead: +91 98XXX XXXXX
          </div>
        </div>
        <div
          style={{
            padding: '12px 22px',
            borderRadius: 999,
            backgroundColor: '#10B981',
            color: '#FFFFFF',
            fontFamily: FONT_SANS,
            fontWeight: 800,
            fontSize: 20,
          }}
        >
          OPEN CHAT
        </div>
      </div>
    </AbsoluteFill>
  )
}

/* ---------------- ACT 6: ANIMATED LOGO REVEAL & CTA ---------------- */
const Act6LogoOutro = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const logoSpring = spring({ frame: frame - 8, fps, config: { damping: 12, stiffness: 100 } })
  const ctaSpring = spring({ frame: frame - 42, fps, config: { damping: 14, stiffness: 120 } })
  const haloRotate = frame * 0.45
  const pulse = 1 + Math.sin(frame * 0.14) * 0.025

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 35%, #EDE9FE 0%, #EDF3FF 50%, #FAFBFF 100%)',
        overflow: 'hidden',
        alignItems: 'center',
      }}
    >
      {/* Rotating Geometric Halo */}
      <div
        style={{
          position: 'absolute',
          top: 320,
          width: 460,
          height: 460,
          borderRadius: 230,
          border: '2px dashed rgba(70,92,255,0.28)',
          transform: `rotate(${haloRotate}deg) scale(${logoSpring})`,
        }}
      />

      {/* Real Company Logo Container */}
      <div
        style={{
          position: 'absolute',
          top: 390,
          width: 320,
          height: 320,
          borderRadius: 64,
          backgroundColor: '#FFFFFF',
          boxShadow: '0 30px 80px rgba(70,92,255,0.18)',
          border: '2px solid #E5E7F2',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${logoSpring})`,
        }}
      >
        <Img src={staticFile('brand/logo.png')} style={{ width: 230, height: 230, objectFit: 'contain' }} />
      </div>

      {/* Brand Name & Tagline */}
      <div
        style={{
          position: 'absolute',
          top: 760,
          left: 64,
          right: 64,
          textAlign: 'center',
          opacity: ctaSpring,
          transform: `translateY(${interpolate(ctaSpring, [0, 1], [30, 0])}px)`,
        }}
      >
        <div style={{ fontFamily: FONT_SANS, fontSize: 52, fontWeight: 900, color: BRAND.dark, letterSpacing: '-0.02em' }}>
          NEXT GEN CRAFTER
        </div>
        <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 700, color: BRAND.blue, letterSpacing: '0.22em', marginTop: 8 }}>
          CRAFT. CREATE. CONQUER.
        </div>

        {/* Website & WhatsApp Pill */}
        <div
          style={{
            marginTop: 48,
            display: 'inline-flex',
            flexDirection: 'column',
            gap: 16,
            alignItems: 'center',
            transform: `scale(${pulse})`,
          }}
        >
          <div
            style={{
              background: `linear-gradient(135deg, ${BRAND.blue}, ${BRAND.violet})`,
              color: '#FFFFFF',
              padding: '22px 54px',
              borderRadius: 999,
              fontFamily: FONT_SANS,
              fontWeight: 800,
              fontSize: 34,
              boxShadow: '0 20px 50px rgba(70,92,255,0.32)',
            }}
          >
            nextgencrafter.in
          </div>
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '2px solid #E5E7F2',
              color: BRAND.dark,
              padding: '16px 40px',
              borderRadius: 999,
              fontFamily: FONT_MONO,
              fontWeight: 700,
              fontSize: 26,
            }}
          >
            WhatsApp: +91 88381 71655
          </div>
        </div>
      </div>
    </AbsoluteFill>
  )
}

/* ---------------- MAIN COMPOSITION ---------------- */
export const Day01Cinematic = () => {
  const frame = useCurrentFrame()
  const activeScene = SCENES.find((s) => frame >= s.start && frame < s.end) || SCENES[SCENES.length - 1]
  const progressPct = ((frame + 1) / 1665) * 100

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
      <Audio src={staticFile('audio/Day-01-master-audio.wav')} />

      <Sequence from={0} durationInFrames={312}>
        <Act1Hook />
      </Sequence>
      <Sequence from={312} durationInFrames={324}>
        <Act2Problem />
      </Sequence>
      <Sequence from={636} durationInFrames={249}>
        <Act3Laptop3D />
      </Sequence>
      <Sequence from={885} durationInFrames={258}>
        <Act4Mobile3D />
      </Sequence>
      <Sequence from={1143} durationInFrames={207}>
        <Act5LeadCapture />
      </Sequence>
      <Sequence from={1350} durationInFrames={315}>
        <Act6LogoOutro />
      </Sequence>

      {/* Persistent Safe-Zone Top Brand Pill (Y = 124px) */}
      <div
        style={{
          position: 'absolute',
          top: 124,
          left: 64,
          width: 952,
          height: 78,
          borderRadius: 999,
          backgroundColor: 'rgba(255,255,255,0.94)',
          border: '1.5px solid #E5E7F2',
          boxShadow: '0 10px 30px rgba(19,22,41,0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 20px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Img src={staticFile('brand/Icon.png')} style={{ width: 46, height: 46, objectFit: 'contain' }} />
          <div>
            <div style={{ fontFamily: FONT_SANS, fontWeight: 800, fontSize: 21, color: BRAND.dark, lineHeight: 1.1 }}>
              Next Gen Crafter
            </div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 13, color: BRAND.blue }}>
              TECHNOLOGIES
            </div>
          </div>
        </div>
        <div
          style={{
            backgroundColor: BRAND.blue,
            color: '#FFFFFF',
            padding: '10px 22px',
            borderRadius: 999,
            fontFamily: FONT_MONO,
            fontWeight: 700,
            fontSize: 17,
          }}
        >
          {activeScene.tag}
        </div>
      </div>

      {/* Persistent Safe-Zone High-Contrast Subtitles (Y = 1345..1495px) */}
      <div
        style={{
          position: 'absolute',
          top: 1345,
          left: 64,
          width: 952,
          minHeight: 140,
          borderRadius: 28,
          backgroundColor: 'rgba(19, 22, 41, 0.92)',
          border: '1.5px solid rgba(255,255,255,0.14)',
          boxShadow: '0 16px 40px rgba(0,0,0,0.35)',
          padding: '22px 34px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        <span style={{ fontFamily: FONT_SANS, fontWeight: 700, fontSize: 29, lineHeight: 1.38, color: '#FFFFFF' }}>
          {activeScene.narration}
        </span>
      </div>

      {/* Bottom Safe-Zone Progress Bar */}
      <div
        style={{
          position: 'absolute',
          top: 1508,
          left: 64,
          width: 952,
          height: 6,
          borderRadius: 3,
          backgroundColor: 'rgba(255,255,255,0.22)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${BRAND.blue}, ${BRAND.coral})`,
          }}
        />
      </div>
    </AbsoluteFill>
  )
}
