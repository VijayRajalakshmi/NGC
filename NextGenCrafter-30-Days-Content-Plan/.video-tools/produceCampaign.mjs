import fs from 'fs'
import path from 'path'
import { execFile } from 'child_process'
import { promisify } from 'util'
import sharp from 'sharp'
import ffmpegPath from 'ffmpeg-static'
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts'
import { weeks12 } from './weeks12.mjs'
import { weeks34 } from './weeks34.mjs'

const execFileAsync = promisify(execFile)
const ALL_DAYS = [...weeks12, ...weeks34]

const ROOT = path.resolve(import.meta.dirname, '..')
const LOGO_ICON = path.join(ROOT, '01-Brand-Assets', 'Company-Logo', 'Icon.png')
const LOGO_FULL = path.join(ROOT, '01-Brand-Assets', 'Company-Logo', 'logo.png')
const BG_AUDIO = path.join(ROOT, '03-Generated-Assets', 'Audio', 'bg-ambient.wav')

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function wrapLines(text, maxChars = 26) {
  const words = text.split(/\s+/)
  const lines = []
  let current = ''
  for (const w of words) {
    if ((current + ' ' + w).trim().length <= maxChars) {
      current = (current + ' ' + w).trim()
    } else {
      if (current) lines.push(current)
      current = w
    }
  }
  if (current) lines.push(current)
  return lines
}

function formatSrtTime(sec) {
  const ms = Math.round((sec % 1) * 1000)
  const total = Math.floor(sec)
  const s = total % 60
  const m = Math.floor(total / 60) % 60
  const h = Math.floor(total / 3600)
  const pad = (n, len = 2) => String(n).padStart(len, '0')
  return `${pad(h)}:${pad(m)}:${pad(s)},${pad(ms, 3)}`
}

// Generate original royalty-free ambient synth WAV (60s stereo 44.1kHz)
function ensureAmbientAudio() {
  if (fs.existsSync(BG_AUDIO)) return
  const sampleRate = 44100
  const duration = 60
  const numSamples = sampleRate * duration
  const buffer = Buffer.alloc(44 + numSamples * 2)
  buffer.write('RIFF', 0)
  buffer.writeUInt32LE(36 + numSamples * 2, 4)
  buffer.write('WAVE', 8)
  buffer.write('fmt ', 12)
  buffer.writeUInt32LE(16, 16)
  buffer.writeUInt16LE(1, 20)
  buffer.writeUInt16LE(1, 22)
  buffer.writeUInt32LE(sampleRate, 24)
  buffer.writeUInt32LE(sampleRate * 2, 28)
  buffer.writeUInt16LE(2, 32)
  buffer.writeUInt16LE(16, 34)
  buffer.write('data', 36)
  buffer.writeUInt32LE(numSamples * 2, 40)

  const chords = [
    [220.0, 261.63, 329.63, 392.0],
    [174.61, 220.0, 261.63, 349.23],
    [196.0, 246.94, 293.66, 392.0],
    [164.81, 196.0, 246.94, 329.63],
  ]

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate
    const chordIdx = Math.floor(t / 4) % chords.length
    const freqs = chords[chordIdx]
    const env = 0.65 + 0.35 * Math.sin(2 * Math.PI * 0.25 * t)
    let sample = 0
    for (const f of freqs) {
      sample += Math.sin(2 * Math.PI * f * t) * 0.16
    }
    // Gentle soft pulse
    const pulse = Math.sin(2 * Math.PI * 2 * t) > 0.7 ? 0.05 * Math.sin(2 * Math.PI * 440 * t) : 0
    const val = Math.max(-1, Math.min(1, (sample + pulse) * env * 0.28))
    buffer.writeInt16LE(Math.round(val * 32767), 44 + i * 2)
  }
  fs.writeFileSync(BG_AUDIO, buffer)
}

function buildVisualModuleSvg(visual, dayObj, scene) {
  switch (visual) {
    case 'phone-social':
      return `
        <rect x="330" y="640" width="420" height="580" rx="44" fill="#FFFFFF" stroke="#E5E7F2" stroke-width="4"/>
        <rect x="358" y="690" width="364" height="440" rx="24" fill="#F2F0FF"/>
        <circle cx="410" cy="742" r="24" fill="#465CFF"/>
        <rect x="450" y="726" width="190" height="14" rx="7" fill="#131629"/>
        <rect x="450" y="748" width="120" height="10" rx="5" fill="#4B5568" opacity="0.6"/>
        <rect x="386" y="790" width="308" height="210" rx="18" fill="url(#accentGrad)"/>
        <text x="540" y="888" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="28" fill="#FFFFFF">SOCIAL FEED / DM</text>
        <text x="540" y="928" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" fill="#FFFFFF" opacity="0.9">Unstructured Enquiry Flow</text>
        <rect x="386" y="1024" width="308" height="72" rx="14" fill="#FFFFFF" stroke="#FF684A" stroke-width="2"/>
        <text x="540" y="1068" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="22" fill="#FF684A">Algorithm Limited Reach</text>
      `
    case 'search-bar':
      return `
        <rect x="110" y="680" width="860" height="96" rx="48" fill="#FFFFFF" stroke="#465CFF" stroke-width="3"/>
        <circle cx="172" cy="728" r="20" fill="none" stroke="#465CFF" stroke-width="4"/>
        <line x1="186" y1="742" x2="202" y2="758" stroke="#465CFF" stroke-width="4" stroke-linecap="round"/>
        <text x="230" y="738" font-family="Arial,sans-serif" font-weight="700" font-size="28" fill="#131629">Web &amp; Software Services Near Me</text>
        <rect x="110" y="810" width="860" height="360" rx="26" fill="#FFFFFF" stroke="#E5E7F2" stroke-width="2"/>
        <rect x="148" y="845" width="240" height="36" rx="18" fill="#EDF3FF"/>
        <text x="268" y="870" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="18" fill="#465CFF">GOOGLE SEARCH RESULT</text>
        <text x="148" y="930" font-family="Arial,sans-serif" font-weight="800" font-size="32" fill="#465CFF">Next Gen Crafter Technologies</text>
        <text x="148" y="972" font-family="Consolas,monospace" font-size="21" fill="#10B981">https://nextgencrafter.in ✓</text>
        <text x="148" y="1022" font-family="Arial,sans-serif" font-size="23" fill="#4B5568">Custom websites, software, CRM &amp; local SEO</text>
        <text x="148" y="1058" font-family="Arial,sans-serif" font-size="23" fill="#4B5568">for Coimbatore, Chennai &amp; Tamil Nadu.</text>
        <rect x="148" y="1090" width="230" height="44" rx="22" fill="#465CFF"/>
        <text x="263" y="1119" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="19" fill="#FFFFFF">Visit Website →</text>
      `
    case 'code-window':
      return `
        <rect x="100" y="650" width="880" height="540" rx="26" fill="#131629"/>
        <rect x="100" y="650" width="880" height="62" rx="26" fill="#1E2340"/>
        <circle cx="146" cy="681" r="9" fill="#FF684A"/>
        <circle cx="176" cy="681" r="9" fill="#F59E0B"/>
        <circle cx="206" cy="681" r="9" fill="#10B981"/>
        <text x="248" y="688" font-family="Consolas,monospace" font-size="20" fill="#94A3B8">App.jsx — NextGenCrafter</text>
        <text x="144" y="772" font-family="Consolas,monospace" font-size="24" fill="#8055E8">export default function</text>
        <text x="495" y="772" font-family="Consolas,monospace" font-size="24" fill="#FFFFFF">BusinessSite() {</text>
        <text x="176" y="822" font-family="Consolas,monospace" font-size="22" fill="#94A3B8">const stack = ['React 19', 'Vite', 'Node.js'];</text>
        <text x="176" y="872" font-family="Consolas,monospace" font-size="22" fill="#34D399">const speed = 'Sub-Second LCP';</text>
        <text x="176" y="922" font-family="Consolas,monospace" font-size="22" fill="#FF684A">const leads = 'WhatsApp + CRM Sync';</text>
        <text x="176" y="972" font-family="Consolas,monospace" font-size="22" fill="#60A5FA">return &lt;HighConvertingUI /&gt;;</text>
        <text x="144" y="1022" font-family="Consolas,monospace" font-size="24" fill="#FFFFFF">}</text>
        <rect x="144" y="1076" width="792" height="72" rx="14" fill="#1E2340" stroke="#465CFF" stroke-width="2"/>
        <text x="540" y="1120" text-anchor="middle" font-family="Consolas,monospace" font-weight="700" font-size="22" fill="#34D399">✓ vite build succeeded • Zero Template Bloat</text>
      `
    case 'devices':
      return `
        <rect x="95" y="670" width="600" height="410" rx="22" fill="#FFFFFF" stroke="#E5E7F2" stroke-width="3"/>
        <rect x="95" y="670" width="600" height="48" rx="22" fill="#F2F0FF"/>
        <text x="130" y="701" font-family="Consolas,monospace" font-size="18" fill="#465CFF">DESKTOP • 1280px</text>
        <rect x="130" y="746" width="250" height="140" rx="14" fill="#EDF3FF"/>
        <rect x="405" y="746" width="250" height="140" rx="14" fill="#F2F0FF"/>
        <rect x="130" y="908" width="525" height="130" rx="14" fill="#FAFBFF" stroke="#E5E7F2"/>
        <rect x="650" y="760" width="335" height="450" rx="34" fill="#FFFFFF" stroke="#465CFF" stroke-width="4"/>
        <rect x="676" y="806" width="283" height="360" rx="20" fill="#EDF3FF"/>
        <text x="818" y="852" text-anchor="middle" font-family="Consolas,monospace" font-weight="700" font-size="19" fill="#465CFF">MOBILE • 390px</text>
        <rect x="702" y="884" width="231" height="110" rx="14" fill="#FFFFFF"/>
        <rect x="702" y="1014" width="231" height="58" rx="29" fill="#465CFF"/>
        <text x="818" y="1050" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="18" fill="#FFFFFF">WhatsApp Enquiry</text>
      `
    case 'workflow-mini':
      return `
        <rect x="130" y="660" width="820" height="106" rx="22" fill="#FFFFFF" stroke="#465CFF" stroke-width="3"/>
        <text x="540" y="722" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="28" fill="#131629">01. Visitor Submits Website Enquiry</text>
        <line x1="540" y1="766" x2="540" y2="816" stroke="#465CFF" stroke-width="4" stroke-dasharray="8 6"/>
        <rect x="130" y="816" width="820" height="106" rx="22" fill="#F2F0FF" stroke="#8055E8" stroke-width="3"/>
        <text x="540" y="878" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="28" fill="#465CFF">02. Automated Webhook &amp; Sheet Sync</text>
        <line x1="540" y1="922" x2="540" y2="972" stroke="#8055E8" stroke-width="4" stroke-dasharray="8 6"/>
        <rect x="130" y="972" width="820" height="106" rx="22" fill="url(#accentGrad)"/>
        <text x="540" y="1034" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="28" fill="#FFFFFF">03. Instant Team WhatsApp &amp; Email Alert</text>
      `
    case 'comparison':
      return `
        <rect x="90" y="665" width="430" height="490" rx="26" fill="#FFFFFF" stroke="#FF684A" stroke-width="3"/>
        <rect x="125" y="705" width="180" height="42" rx="21" fill="#FFF0EC"/>
        <text x="215" y="733" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="20" fill="#FF684A">OLD / LIMITED</text>
        <text x="125" y="815" font-family="Arial,sans-serif" font-size="25" fill="#4B5568">✕ Slow Mobile Speed</text>
        <text x="125" y="885" font-family="Arial,sans-serif" font-size="25" fill="#4B5568">✕ Lost DMs &amp; Leads</text>
        <text x="125" y="955" font-family="Arial,sans-serif" font-size="25" fill="#4B5568">✕ Zero Google Reach</text>
        <text x="125" y="1025" font-family="Arial,sans-serif" font-size="25" fill="#4B5568">✕ Weak Trust Signal</text>
        <rect x="560" y="665" width="430" height="490" rx="26" fill="#FFFFFF" stroke="#465CFF" stroke-width="3"/>
        <rect x="595" y="705" width="210" height="42" rx="21" fill="#EDF3FF"/>
        <text x="700" y="733" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="20" fill="#465CFF">NGC ENGINEERED</text>
        <text x="595" y="815" font-family="Arial,sans-serif" font-weight="700" font-size="25" fill="#131629">✓ Sub-Second React</text>
        <text x="595" y="885" font-family="Arial,sans-serif" font-weight="700" font-size="25" fill="#131629">✓ Automated Routing</text>
        <text x="595" y="955" font-family="Arial,sans-serif" font-weight="700" font-size="25" fill="#131629">✓ Built-In Tech SEO</text>
        <text x="595" y="1025" font-family="Arial,sans-serif" font-weight="700" font-size="25" fill="#131629">✓ Full IP Ownership</text>
      `
    case 'alert-banner':
      return `
        <rect x="110" y="675" width="860" height="440" rx="28" fill="#FFF5F2" stroke="#FF684A" stroke-width="3"/>
        <rect x="160" y="730" width="230" height="44" rx="22" fill="#FF684A"/>
        <text x="275" y="759" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="20" fill="#FFFFFF">CRITICAL CHECK</text>
        <text x="160" y="845" font-family="Arial,sans-serif" font-weight="800" font-size="36" fill="#131629">${esc(scene.headline.slice(0, 34))}</text>
        <text x="160" y="910" font-family="Arial,sans-serif" font-size="26" fill="#4B5568">Every second of delay or missed follow-up</text>
        <text x="160" y="950" font-family="Arial,sans-serif" font-size="26" fill="#4B5568">sends qualified prospects to competitors.</text>
        <rect x="160" y="1005" width="380" height="58" rx="29" fill="#131629"/>
        <text x="350" y="1042" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="22" fill="#FFFFFF">Fix With Clean Engineering →</text>
      `
    case 'checklist-2':
      return `
        <rect x="110" y="660" width="860" height="130" rx="22" fill="#FFFFFF" stroke="#465CFF" stroke-width="2.5"/>
        <circle cx="172" cy="725" r="24" fill="#465CFF"/>
        <text x="172" y="734" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="24" fill="#FFFFFF">✓</text>
        <text x="220" y="734" font-family="Arial,sans-serif" font-weight="700" font-size="28" fill="#131629">Mobile-First Speed &amp; Clean UX</text>
        <rect x="110" y="815" width="860" height="130" rx="22" fill="#FFFFFF" stroke="#8055E8" stroke-width="2.5"/>
        <circle cx="172" cy="880" r="24" fill="#8055E8"/>
        <text x="172" y="889" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="24" fill="#FFFFFF">✓</text>
        <text x="220" y="889" font-family="Arial,sans-serif" font-weight="700" font-size="28" fill="#131629">Technical SEO &amp; Local Visibility</text>
        <rect x="110" y="970" width="860" height="130" rx="22" fill="#FFFFFF" stroke="#FF684A" stroke-width="2.5"/>
        <circle cx="172" cy="1035" r="24" fill="#FF684A"/>
        <text x="172" y="1044" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="24" fill="#FFFFFF">✓</text>
        <text x="220" y="1044" font-family="Arial,sans-serif" font-weight="700" font-size="28" fill="#131629">Direct WhatsApp &amp; CRM Lead Capture</text>
      `
    case 'brand-cta':
      return `
        <rect x="95" y="655" width="890" height="510" rx="34" fill="url(#accentGrad)"/>
        <text x="540" y="820" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="42" fill="#FFFFFF">NEXT GEN CRAFTER</text>
        <text x="540" y="870" text-anchor="middle" font-family="Consolas,monospace" font-weight="700" font-size="24" fill="#FFFFFF" opacity="0.9">TECHNOLOGIES • CRAFT. CREATE. CONQUER.</text>
        <rect x="240" y="925" width="600" height="72" rx="36" fill="#FF684A"/>
        <text x="540" y="970" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="28" fill="#FFFFFF">WhatsApp: +91 88381 71655</text>
        <text x="540" y="1065" text-anchor="middle" font-family="Consolas,monospace" font-weight="700" font-size="28" fill="#FFFFFF">https://nextgencrafter.in</text>
      `
    case 'bento-cards':
    case 'browser-hero':
    default:
      return `
        <rect x="95" y="655" width="890" height="235" rx="26" fill="#FFFFFF" stroke="#465CFF" stroke-width="2.5"/>
        <rect x="135" y="695" width="190" height="36" rx="18" fill="#EDF3FF"/>
        <text x="230" y="720" text-anchor="middle" font-family="Consolas,monospace" font-weight="700" font-size="18" fill="#465CFF">DAY ${String(dayObj.day).padStart(2, '0')} DEMO</text>
        <text x="135" y="782" font-family="Arial,sans-serif" font-weight="800" font-size="32" fill="#131629">${esc(dayObj.title.slice(0, 38))}</text>
        <text x="135" y="832" font-family="Arial,sans-serif" font-size="23" fill="#4B5568">Websites • Custom Software • Automation • SEO</text>
        <rect x="95" y="920" width="428" height="225" rx="24" fill="#F2F0FF" stroke="#E5E7F2" stroke-width="2"/>
        <text x="135" y="990" font-family="Arial,sans-serif" font-weight="800" font-size="28" fill="#465CFF">Sub-Second UX</text>
        <text x="135" y="1038" font-family="Arial,sans-serif" font-size="22" fill="#4B5568">Built with React &amp; Vite</text>
        <text x="135" y="1078" font-family="Arial,sans-serif" font-size="22" fill="#4B5568">for mobile speed.</text>
        <rect x="557" y="920" width="428" height="225" rx="24" fill="#FFF5F2" stroke="#FF684A" stroke-width="2"/>
        <text x="597" y="990" font-family="Arial,sans-serif" font-weight="800" font-size="28" fill="#FF684A">Lead Ready</text>
        <text x="597" y="1038" font-family="Arial,sans-serif" font-size="22" fill="#4B5568">WhatsApp + Google</text>
        <text x="597" y="1078" font-family="Arial,sans-serif" font-size="22" fill="#4B5568">Sheets &amp; CRM sync.</text>
      `
  }
}

async function renderScenePng(dayObj, scene, sceneIndex, outPath) {
  const headlineLines = wrapLines(scene.headline, 24).slice(0, 3)
  const subLines = wrapLines(scene.sub, 42).slice(0, 2)
  const captionLines = wrapLines(scene.narration, 38).slice(0, 3)

  const svg = `
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="bgGlow" cx="80%" cy="18%" r="70%">
        <stop offset="0%" stop-color="#EDE9FE"/>
        <stop offset="55%" stop-color="#EDF3FF"/>
        <stop offset="100%" stop-color="#FAFBFF"/>
      </radialGradient>
      <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#465CFF"/>
        <stop offset="100%" stop-color="#8055E8"/>
      </linearGradient>
      <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
        <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#465CFF" stroke-opacity="0.05" stroke-width="1"/>
      </pattern>
    </defs>

    <rect width="1080" height="1920" fill="url(#bgGlow)"/>
    <rect width="1080" height="1920" fill="url(#grid)"/>

    <!-- Top Safe-Zone Brand Header Pill -->
    <rect x="80" y="175" width="920" height="84" rx="42" fill="#FFFFFF" stroke="#E5E7F2" stroke-width="2"/>
    <text x="178" y="213" font-family="Arial,sans-serif" font-weight="800" font-size="24" fill="#131629">Next Gen Crafter</text>
    <text x="178" y="241" font-family="Consolas,monospace" font-weight="700" font-size="16" fill="#465CFF">TECHNOLOGIES • CRAFT. CREATE. CONQUER.</text>
    <rect x="765" y="193" width="210" height="48" rx="24" fill="#465CFF"/>
    <text x="870" y="224" text-anchor="middle" font-family="Consolas,monospace" font-weight="700" font-size="19" fill="#FFFFFF">DAY ${String(dayObj.day).padStart(2, '0')} / 30</text>

    <!-- Scene Tag -->
    <rect x="85" y="305" width="320" height="44" rx="22" fill="#F2F0FF" stroke="#465CFF" stroke-opacity="0.25"/>
    <text x="245" y="334" text-anchor="middle" font-family="Consolas,monospace" font-weight="700" font-size="20" fill="#465CFF">${esc(scene.tag)}</text>

    <!-- Headline -->
    ${headlineLines
      .map(
        (line, i) =>
          `<text x="85" y="${418 + i * 66}" font-family="Arial,sans-serif" font-weight="800" font-size="54" fill="#131629">${esc(line)}</text>`
      )
      .join('\n')}

    <!-- Subheadline -->
    ${subLines
      .map(
        (line, i) =>
          `<text x="85" y="${438 + headlineLines.length * 66 + i * 38}" font-family="Arial,sans-serif" font-weight="500" font-size="28" fill="#4B5568">${esc(line)}</text>`
      )
      .join('\n')}

    <!-- Visual Stage -->
    ${buildVisualModuleSvg(scene.visual, dayObj, scene)}

    <!-- Mobile-Safe High-Contrast Subtitle Pill (Y: 1320 - 1500) -->
    <rect x="80" y="1310" width="920" height="175" rx="28" fill="#131629" fill-opacity="0.94"/>
    ${captionLines
      .map(
        (line, i) =>
          `<text x="540" y="${1374 + i * 44}" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="30" fill="${i === 0 ? '#FFFFFF' : '#E2E8F0'}">${esc(line)}</text>`
      )
      .join('\n')}

    <!-- Scene Progress Indicators -->
    ${[0, 1, 2, 3, 4, 5]
      .map((idx) => {
        const w = 140
        const x = 90 + idx * 152
        const fill = idx <= sceneIndex ? '#465CFF' : '#E5E7F2'
        return `<rect x="${x}" y="1520" width="${w}" height="8" rx="4" fill="${fill}"/>`
      })
      .join('\n')}

    <text x="540" y="1572" text-anchor="middle" font-family="Consolas,monospace" font-weight="700" font-size="21" fill="#4B5568">nextgencrafter.in  •  WhatsApp: +91 88381 71655</text>
  </svg>`

  const iconBuf = await sharp(LOGO_ICON).resize(64, 64, { fit: 'contain' }).png().toBuffer()
  const composites = [{ input: iconBuf, top: 185, left: 96 }]

  if (scene.visual === 'brand-cta') {
    const fullLogoBuf = await sharp(LOGO_FULL).resize(140, 140, { fit: 'contain' }).png().toBuffer()
    composites.push({ input: fullLogoBuf, top: 675, left: 470 })
  }

  await sharp(Buffer.from(svg)).composite(composites).png().toFile(outPath)
}

async function renderThumbnail(dayObj, outPath, badgeText) {
  const titleLines = wrapLines(dayObj.title, 20).slice(0, 3)
  const hookLines = wrapLines(dayObj.hook, 34).slice(0, 2)
  const svg = `
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="thumbBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FAFBFF"/>
        <stop offset="50%" stop-color="#F2F0FF"/>
        <stop offset="100%" stop-color="#EDF3FF"/>
      </linearGradient>
      <linearGradient id="ctaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#465CFF"/>
        <stop offset="100%" stop-color="#8055E8"/>
      </linearGradient>
    </defs>
    <rect width="1080" height="1920" fill="url(#thumbBg)"/>
    <rect x="85" y="230" width="910" height="1360" rx="44" fill="#FFFFFF" stroke="#E5E7F2" stroke-width="4"/>
    <rect x="145" y="300" width="320" height="58" rx="29" fill="#FF684A"/>
    <text x="305" y="338" text-anchor="middle" font-family="Consolas,monospace" font-weight="800" font-size="24" fill="#FFFFFF">DAY ${String(dayObj.day).padStart(2, '0')} • ${esc(badgeText)}</text>
    ${titleLines
      .map(
        (l, i) =>
          `<text x="145" y="${495 + i * 96}" font-family="Arial,sans-serif" font-weight="800" font-size="76" fill="#131629">${esc(l)}</text>`
      )
      .join('\n')}
    <rect x="145" y="840" width="790" height="230" rx="28" fill="#F2F0FF"/>
    ${hookLines
      .map(
        (l, i) =>
          `<text x="190" y="${935 + i * 54}" font-family="Arial,sans-serif" font-weight="700" font-size="36" fill="#465CFF">${esc(l)}</text>`
      )
      .join('\n')}
    <rect x="145" y="1140" width="790" height="190" rx="30" fill="url(#ctaGrad)"/>
    <text x="540" y="1225" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="36" fill="#FFFFFF">NEXT GEN CRAFTER TECHNOLOGIES</text>
    <text x="540" y="1282" text-anchor="middle" font-family="Consolas,monospace" font-weight="700" font-size="24" fill="#FFFFFF">CRAFT. CREATE. CONQUER. • nextgencrafter.in</text>
  </svg>`

  const logoBuf = await sharp(LOGO_ICON).resize(110, 110, { fit: 'contain' }).png().toBuffer()
  await sharp(Buffer.from(svg))
    .composite([{ input: logoBuf, top: 1410, left: 485 }])
    .png()
    .toFile(outPath)
}

function writeDocsForDay(dayObj) {
  const dayStr = `Day-${String(dayObj.day).padStart(2, '0')}`
  const scriptDir = path.join(ROOT, '02-Video-Scripts', dayStr)
  fs.mkdirSync(scriptDir, { recursive: true })

  const scriptMd = `# ${dayStr} — ${dayObj.title}

- **Creative Style:** ${dayObj.style} (${dayObj.styleName})
- **Target Duration:** 35–42 seconds (9:16 Vertical, 1080×1920, 30 FPS)
- **Opening Hook:** "${dayObj.hook}"
- **Closing CTA:** "${dayObj.cta}"

---

## Spoken Narration Script (Indian English)

${dayObj.scenes
  .map(
    (s, i) => `### Scene ${i + 1} (${s.tag})
- **Visual:** ${s.headline} — *${s.sub}*
- **Narration:** "${s.narration}"`
  )
  .join('\n\n')}
`
  fs.writeFileSync(path.join(scriptDir, 'SCRIPT.md'), scriptMd, 'utf8')

  const storyboardMd = `# ${dayStr} Storyboard — ${dayObj.title}

| Scene | Time | Visual Layout | On-Screen Text | Audio / SFX |
| :---: | :--- | :--- | :--- | :--- |
${dayObj.scenes
  .map((s, i) => `| 0${i + 1} | ${i * 6}s – ${(i + 1) * 6}s | \`${s.visual}\` | **${s.headline}** | Voiceover + Soft Ambient Bed |`)
  .join('\n')}
`
  fs.writeFileSync(path.join(scriptDir, 'STORYBOARD.md'), storyboardMd, 'utf8')

  // SRT Subtitles
  const srt = dayObj.scenes
    .map((s, i) => {
      const start = i * 6.0
      const end = (i + 1) * 6.0
      return `${i + 1}\n${formatSrtTime(start)} --> ${formatSrtTime(end)}\n${s.narration}\n`
    })
    .join('\n')
  fs.writeFileSync(path.join(ROOT, '03-Generated-Assets', 'Subtitles', `${dayStr}.srt`), srt, 'utf8')

  // Social Media Captions (5 Platforms)
  const ig = `# Instagram Reel — ${dayStr}: ${dayObj.title}

**Cover Title:** ${dayObj.title}

${dayObj.hook}

${dayObj.scenes.slice(1, 5).map((s) => `• ${s.headline}`).join('\n')}

${dayObj.cta}

📩 DM us or WhatsApp **+91 88381 71655**
🌐 Visit **https://nextgencrafter.in**

${dayObj.hashtags}
`
  fs.writeFileSync(path.join(ROOT, '06-Social-Media-Captions', 'Instagram', `${dayStr}.md`), ig, 'utf8')

  const yt = `# YouTube Shorts — ${dayStr}: ${dayObj.title}

**Title:** ${dayObj.title} | Next Gen Crafter Technologies #Shorts

**Description:**
${dayObj.hook}

In this short video, Next Gen Crafter Technologies breaks down ${dayObj.title.toLowerCase()} for growing businesses in Coimbatore, Chennai, and across India.

🌐 Website: https://nextgencrafter.in
📱 WhatsApp Enquiry: +91 88381 71655

**Keywords:** web development, software development, Coimbatore, Chennai, business website, Next Gen Crafter
${dayObj.hashtags}
`
  fs.writeFileSync(path.join(ROOT, '06-Social-Media-Captions', 'YouTube', `${dayStr}.md`), yt, 'utf8')

  const fb = `# Facebook Reel — ${dayStr}: ${dayObj.title}

${dayObj.hook}

${dayObj.cta}
Message us directly on WhatsApp (+91 88381 71655) or visit https://nextgencrafter.in to get started.

${dayObj.hashtags}
`
  fs.writeFileSync(path.join(ROOT, '06-Social-Media-Captions', 'Facebook', `${dayStr}.md`), fb, 'utf8')

  const li = `# LinkedIn Post — ${dayStr}: ${dayObj.title}

**${dayObj.hook}**

Many growing businesses overlook a critical operational gap: ${dayObj.scenes[1].sub}

At **Next Gen Crafter Technologies**, we engineer practical web platforms, custom software, and workflow automation that solve this cleanly:
${dayObj.scenes.slice(2, 5).map((s) => `- **${s.headline}:** ${s.sub}`).join('\n')}

${dayObj.cta}

Connect with our engineering team: https://nextgencrafter.in | +91 88381 71655

#SoftwareEngineering #WebDevelopment #BusinessGrowth #DigitalTransformation #NextGenCrafter
`
  fs.writeFileSync(path.join(ROOT, '06-Social-Media-Captions', 'LinkedIn', `${dayStr}.md`), li, 'utf8')

  const wa = `# WhatsApp Status — ${dayStr}

*${dayObj.hook}*
${dayObj.cta}
🌐 nextgencrafter.in | 📱 Reply here to discuss your project!
`
  fs.writeFileSync(path.join(ROOT, '06-Social-Media-Captions', 'WhatsApp', `${dayStr}.md`), wa, 'utf8')
}

async function generateVoiceover(dayObj) {
  const dayStr = `Day-${String(dayObj.day).padStart(2, '0')}`
  const outMp3 = path.join(ROOT, '03-Generated-Assets', 'Voiceovers', `${dayStr}.mp3`)
  if (fs.existsSync(outMp3) && fs.statSync(outMp3).size > 10000) {
    return outMp3
  }
  const fullText = dayObj.scenes.map((s) => s.narration).join(' ')
  const voiceName = dayObj.day % 2 === 1 ? 'en-IN-PrabhatNeural' : 'en-IN-NeerjaNeural'
  const tmpDir = path.join(ROOT, '03-Generated-Assets', 'Voiceovers', `_tmp_${dayStr}`)

  let lastErr
  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      fs.rmSync(tmpDir, { recursive: true, force: true })
      fs.mkdirSync(tmpDir, { recursive: true })
      const tts = new MsEdgeTTS()
      await tts.setMetadata(voiceName, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3)
      const { audioFilePath } = await tts.toFile(tmpDir, fullText)
      fs.copyFileSync(audioFilePath, outMp3)
      fs.rmSync(tmpDir, { recursive: true, force: true })
      return outMp3
    } catch (err) {
      lastErr = err
      fs.rmSync(tmpDir, { recursive: true, force: true })
      console.warn(`TTS retry ${attempt}/5 for ${dayStr}: ${err.message}`)
      await new Promise((r) => setTimeout(r, attempt * 2000))
    }
  }
  throw lastErr
}

async function getAudioDuration(filePath) {
  try {
    await execFileAsync(ffmpegPath, ['-i', filePath])
  } catch (err) {
    const m = String(err.stderr || '').match(/Duration:\s*(\d+):(\d+):(\d+\.\d+)/)
    if (m) {
      return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3])
    }
  }
  return 36
}

async function renderDayVideo(dayObj) {
  const dayStr = `Day-${String(dayObj.day).padStart(2, '0')}`
  const outMp4 = path.join(ROOT, '04-Rendered-Videos', dayObj.week, `${dayObj.slug}.mp4`)
  if (fs.existsSync(outMp4) && fs.statSync(outMp4).size > 100000 && !process.argv.includes('--force')) {
    console.log(`Skipping ${dayStr} (already rendered)`)
    return { day: dayObj.day, outMp4, duration: 'cached' }
  }
  const voicePath = await generateVoiceover(dayObj)
  const audioDur = Math.max(30, Math.min(58, (await getAudioDuration(voicePath)) + 1.2))
  const sceneDur = Number((audioDur / 6).toFixed(2))
  const fadeDur = 0.45

  // Render thumbnails
  await renderThumbnail(dayObj, path.join(ROOT, '05-Thumbnails', 'Instagram', `${dayStr}-IG.png`), 'REEL')
  await renderThumbnail(dayObj, path.join(ROOT, '05-Thumbnails', 'YouTube', `${dayStr}-YT.png`), 'SHORTS')

  // Render 6 scene frames
  const frameDir = path.join(ROOT, '03-Generated-Assets', 'Images', dayStr)
  fs.mkdirSync(frameDir, { recursive: true })
  const framePaths = []
  for (let i = 0; i < 6; i++) {
    const fp = path.join(frameDir, `scene-0${i + 1}.png`)
    await renderScenePng(dayObj, dayObj.scenes[i], i, fp)
    framePaths.push(fp)
  }

  const inputDur = (sceneDur + fadeDur).toFixed(2)

  const inputs = []
  for (const fp of framePaths) {
    inputs.push('-loop', '1', '-t', inputDur, '-i', fp)
  }
  inputs.push('-i', voicePath)
  inputs.push('-stream_loop', '-1', '-t', audioDur.toFixed(2), '-i', BG_AUDIO)

  const transitions = ['fade', 'slideleft', 'smoothup', 'slideright', 'fade']
  let filter = ''
  let lastLabel = '[0:v]'
  for (let i = 1; i < 6; i++) {
    const offset = (i * sceneDur).toFixed(2)
    const outLabel = i === 5 ? '[vout]' : `[v${i}]`
    filter += `${lastLabel}[${i}:v]xfade=transition=${transitions[i - 1]}:duration=${fadeDur}:offset=${offset}${outLabel};`
    lastLabel = outLabel
  }
  filter += `[6:a]apad=pad_dur=1.5[vo];[7:a]volume=0.14[bgm];[vo][bgm]amix=inputs=2:duration=shortest:dropout_transition=2[aout]`

  await execFileAsync(ffmpegPath, [
    '-y',
    ...inputs,
    '-filter_complex',
    filter,
    '-map',
    '[vout]',
    '-map',
    '[aout]',
    '-c:v',
    'libx264',
    '-preset',
    'veryfast',
    '-crf',
    '22',
    '-r',
    '30',
    '-pix_fmt',
    'yuv420p',
    '-c:a',
    'aac',
    '-b:a',
    '128k',
    '-movflags',
    '+faststart',
    '-t',
    audioDur.toFixed(2),
    outMp4,
  ])

  return { day: dayObj.day, outMp4, duration: audioDur.toFixed(1) }
}

function writeIndexes() {
  const thumbIdx = `# Thumbnail Index (Instagram Reels & YouTube Shorts)\n\n| Day | Instagram Cover | YouTube Shorts Cover |\n| :---: | :--- | :--- |\n${ALL_DAYS.map((d) => {
    const s = `Day-${String(d.day).padStart(2, '0')}`
    return `| ${s} | \`05-Thumbnails/Instagram/${s}-IG.png\` | \`05-Thumbnails/YouTube/${s}-YT.png\` |`
  }).join('\n')}\n`
  fs.writeFileSync(path.join(ROOT, '05-Thumbnails', 'THUMBNAIL-INDEX.md'), thumbIdx, 'utf8')

  const vidIdx = `# Rendered Video Index (30 MP4 Videos — 1080×1920, 30 FPS)\n\n| Day | Week | Style | Filename | Status |\n| :---: | :--- | :--- | :--- | :--- |\n${ALL_DAYS.map((d) => {
    const s = `Day-${String(d.day).padStart(2, '0')}`
    const exists = fs.existsSync(path.join(ROOT, '04-Rendered-Videos', d.week, `${d.slug}.mp4`))
    return `| ${s} | ${d.week} | ${d.style} | \`04-Rendered-Videos/${d.week}/${d.slug}.mp4\` | ${exists ? 'Rendered ✓' : 'Pending'} |`
  }).join('\n')}\n`
  fs.writeFileSync(path.join(ROOT, '04-Rendered-Videos', 'VIDEO-INDEX.md'), vidIdx, 'utf8')
}

async function main() {
  const args = process.argv.slice(2)
  const onlyDocs = args.includes('--only-docs')
  const dayArg = args.find((a) => a.startsWith('--day='))
  const fromArg = args.find((a) => a.startsWith('--from='))
  const toArg = args.find((a) => a.startsWith('--to='))

  ensureAmbientAudio()

  for (const d of ALL_DAYS) {
    writeDocsForDay(d)
  }
  console.log('Generated scripts, storyboards, SRT subtitles, and 150 platform captions for Days 01-30.')

  if (onlyDocs) {
    writeIndexes()
    return
  }

  let targets = ALL_DAYS
  if (dayArg) {
    const num = Number(dayArg.split('=')[1])
    targets = ALL_DAYS.filter((d) => d.day === num)
  } else if (fromArg || toArg) {
    const f = fromArg ? Number(fromArg.split('=')[1]) : 1
    const t = toArg ? Number(toArg.split('=')[1]) : 30
    targets = ALL_DAYS.filter((d) => d.day >= f && d.day <= t)
  }

  for (const d of targets) {
    const res = await renderDayVideo(d)
    console.log(`Rendered Day ${String(res.day).padStart(2, '0')} (${res.duration}s) -> ${path.basename(res.outMp4)}`)
  }
  writeIndexes()
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
