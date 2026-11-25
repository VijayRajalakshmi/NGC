import fs from 'fs'
import path from 'path'

const outDir = path.resolve(import.meta.dirname, '..', '03-Generated-Assets', 'B-Roll')
fs.mkdirSync(outDir, { recursive: true })

const queries = [
  { name: 'ecommerce-shopping.mp4', url: 'https://mixkit.co/free-stock-video/online-shopping/' },
  { name: 'analytics-dashboard.mp4', url: 'https://mixkit.co/free-stock-video/analytics/' },
  { name: 'office-teamwork.mp4', url: 'https://mixkit.co/free-stock-video/office-meeting/' },
  { name: 'typing-keyboard.mp4', url: 'https://mixkit.co/free-stock-video/typing/' },
  { name: 'mobile-app-use.mp4', url: 'https://mixkit.co/free-stock-video/mobile-app/' },
  { name: 'startup-founder.mp4', url: 'https://mixkit.co/free-stock-video/startup/' },
]

for (const q of queries) {
  const dest = path.join(outDir, q.name)
  if (fs.existsSync(dest) && fs.statSync(dest).size > 500000) {
    console.log('Cached:', q.name)
    continue
  }
  try {
    const res = await fetch(q.url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
    })
    const html = await res.text()
    const mp4s = [...new Set([...html.matchAll(/https?:\/\/assets\.mixkit\.co\/videos\/[0-9]+\/[0-9]+-(?:1080|720|medium)\.mp4/g)].map((m) => m[0]))]
    // Prefer 720 or medium or 1080 (avoid huge 60MB files if 720/1080 available, pick 1080 or 720)
    const target = mp4s.find((u) => u.endsWith('-720.mp4')) || mp4s.find((u) => u.endsWith('-1080.mp4')) || mp4s[0]
    console.log(q.name, '->', target || 'NONE')
    if (target) {
      const vRes = await fetch(target)
      if (vRes.ok) {
        const buf = Buffer.from(await vRes.arrayBuffer())
        fs.writeFileSync(dest, buf)
        console.log('Saved', q.name, buf.length, 'bytes')
      }
    }
  } catch (e) {
    console.error(q.name, e.message)
  }
}
