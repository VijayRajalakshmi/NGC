import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import { weeks12 } from '../weeks12.mjs'
import { weeks34 } from '../weeks34.mjs'

const ROOT = path.resolve(import.meta.dirname, '..', '..')
const LOGO_ICON = path.join(ROOT, '01-Brand-Assets', 'Company-Logo', 'Icon.png')
const ALL_DAYS = [...weeks12, ...weeks34]

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function wrapLines(text, maxChars = 20) {
  const words = text.split(/\s+/)
  const lines = []
  let cur = ''
  for (const w of words) {
    if ((cur + ' ' + w).trim().length <= maxChars) cur = (cur + ' ' + w).trim()
    else {
      if (cur) lines.push(cur)
      cur = w
    }
  }
  if (cur) lines.push(cur)
  return lines
}

async function renderThumb(dayObj, outPath, badge) {
  if (fs.existsSync(outPath) && fs.statSync(outPath).size > 20000) return
  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  const titleLines = wrapLines(dayObj.title, 20).slice(0, 3)
  const hookLines = wrapLines(dayObj.hook.replace(/["“”]/g, ''), 34).slice(0, 2)
  const svg = `
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="g" cx="50%" cy="30%" r="75%">
        <stop offset="0%" stop-color="#1E293B"/>
        <stop offset="100%" stop-color="#0F172A"/>
      </radialGradient>
      <linearGradient id="pill" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#465CFF"/>
        <stop offset="100%" stop-color="#8055E8"/>
      </linearGradient>
    </defs>
    <rect width="1080" height="1920" fill="url(#g)"/>
    <rect x="80" y="340" width="260" height="56" rx="28" fill="#FF684A"/>
    <text x="210" y="376" text-anchor="middle" font-family="Consolas,monospace" font-weight="700" font-size="24" fill="#FFFFFF">DAY ${String(dayObj.day).padStart(2, '0')} • ${badge}</text>
    ${titleLines.map((l, i) => `<text x="80" y="${500 + i * 98}" font-family="Arial,sans-serif" font-weight="900" font-size="78" fill="#FFFFFF">${esc(l)}</text>`).join('\n')}
    ${hookLines.map((l, i) => `<text x="80" y="${840 + i * 48}" font-family="Arial,sans-serif" font-weight="500" font-size="34" fill="#CBD5E1">${esc(l)}</text>`).join('\n')}
    <rect x="80" y="1020" width="920" height="84" rx="42" fill="url(#pill)"/>
    <text x="540" y="1072" text-anchor="middle" font-family="Consolas,monospace" font-weight="700" font-size="26" fill="#FFFFFF">CRAFT. CREATE. CONQUER. • nextgencrafter.in</text>
  </svg>`
  const iconBuf = await sharp(LOGO_ICON).resize(110, 110, { fit: 'contain' }).png().toBuffer()
  await sharp(Buffer.from(svg)).composite([{ input: iconBuf, top: 1200, left: 485 }]).png().toFile(outPath)
}

for (const d of ALL_DAYS) {
  const ds = `Day-${String(d.day).padStart(2, '0')}`
  await renderThumb(d, path.join(ROOT, '05-Thumbnails', 'Instagram', `${ds}-IG.png`), 'REEL')
  await renderThumb(d, path.join(ROOT, '05-Thumbnails', 'YouTube', `${ds}-YT.png`), 'SHORTS')
}
console.log('Generated all 30 IG + 30 YT thumbnails.')
