import fs from 'fs'
import path from 'path'

const outDir = path.resolve(import.meta.dirname, '..', '03-Generated-Assets', 'B-Roll')
fs.mkdirSync(outDir, { recursive: true })

async function probe(url) {
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
    })
    const html = await res.text()
    const mp4s = [...new Set([...html.matchAll(/https?:\/\/[^"'\s<>\\]+\.(?:mp4|webm)/g)].map((m) => m[0]))]
    console.log(url, '->', res.status, 'len:', html.length, 'videos:', mp4s.slice(0, 6))
    return mp4s
  } catch (e) {
    console.error(url, e.message)
    return []
  }
}

const queries = [
  { name: 'smartphone-scroll.mp4', url: 'https://mixkit.co/free-stock-video/smartphone/' },
  { name: 'laptop-work.mp4', url: 'https://mixkit.co/free-stock-video/laptop/' },
  { name: 'developer-coding.mp4', url: 'https://mixkit.co/free-stock-video/coding/' },
  { name: 'business-meeting.mp4', url: 'https://mixkit.co/free-stock-video/business/' },
  { name: 'coverr-laptop', url: 'https://coverr.co/s?q=laptop' },
]

for (const q of queries) {
  const mp4s = await probe(q.url)
  const target = mp4s.find((u) => u.includes('preview') || u.includes('medium') || u.includes('assets.mixkit.co')) || mp4s[0]
  if (target && q.name.endsWith('.mp4')) {
    console.log('Downloading', q.name, 'from', target)
    const vRes = await fetch(target)
    if (vRes.ok) {
      const buf = Buffer.from(await vRes.arrayBuffer())
      fs.writeFileSync(path.join(outDir, q.name), buf)
      console.log('Saved', q.name, buf.length, 'bytes')
    }
  }
}
