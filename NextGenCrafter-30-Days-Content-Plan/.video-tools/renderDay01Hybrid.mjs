import fs from 'fs'
import path from 'path'
import { execFile, spawn } from 'child_process'
import { promisify } from 'util'
import esbuild from 'esbuild'
import puppeteer from 'puppeteer-core'
import ffmpegPath from 'ffmpeg-static'

const execFileAsync = promisify(execFile)
const TOOLS_DIR = import.meta.dirname
const ROOT = path.resolve(TOOLS_DIR, '..')
const REMOTION_PUBLIC = path.join(TOOLS_DIR, 'remotion', 'public')
const TMP_DIR = path.join(TOOLS_DIR, 'cinematic', '_build')
fs.mkdirSync(TMP_DIR, { recursive: true })

async function buildBaseBroll(baseMp4) {
  const b1 = path.join(REMOTION_PUBLIC, 'broll', 'smartphone-scroll.mp4')
  const b2 = path.join(REMOTION_PUBLIC, 'broll', 'business-meeting.mp4')
  const b3 = path.join(REMOTION_PUBLIC, 'broll', 'developer-coding.mp4')
  const b5 = path.join(REMOTION_PUBLIC, 'broll', 'laptop-work.mp4')

  const filter = [
    // Act 1: 312 frames (10.4s) full-bleed smartphone scroll
    `[0:v]fps=30,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,trim=end_frame=312,setpts=PTS-STARTPTS[v1]`,
    // Act 2: 324 frames (10.8s) business meeting inside (x=64, y=230, w=952, h=360)
    `color=c=#FAFBFF:s=1080x1920:r=30:d=10.8,setsar=1[bg2]`,
    `[1:v]fps=30,scale=952:360:force_original_aspect_ratio=increase,crop=952:360,setsar=1,trim=end_frame=324,setpts=PTS-STARTPTS[b2c]`,
    `[bg2][b2c]overlay=64:230:shortest=1,setsar=1,trim=end_frame=324,setpts=PTS-STARTPTS[v2]`,
    // Act 3: 249 frames (8.3s) developer coding PiP inside (x=64, y=1030, w=460, h=260)
    `color=c=#EDF3FF:s=1080x1920:r=30:d=8.3,setsar=1[bg3]`,
    `[2:v]fps=30,scale=460:260:force_original_aspect_ratio=increase,crop=460:260,setsar=1,trim=end_frame=249,setpts=PTS-STARTPTS[b3c]`,
    `[bg3][b3c]overlay=64:1030:shortest=1,setsar=1,trim=end_frame=249,setpts=PTS-STARTPTS[v3]`,
    // Act 4: 258 frames (8.6s) solid dark backing (covered by React)
    `color=c=#131629:s=1080x1920:r=30:d=8.6,setsar=1,trim=end_frame=258,setpts=PTS-STARTPTS[v4]`,
    // Act 5: 207 frames (6.9s) vertical laptop-work looped
    `[3:v]fps=30,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,trim=end_frame=207,setpts=PTS-STARTPTS[v5]`,
    // Act 6: 315 frames (10.5s) light backing (covered by React logo reveal)
    `color=c=#FAFBFF:s=1080x1920:r=30:d=10.5,setsar=1,trim=end_frame=315,setpts=PTS-STARTPTS[v6]`,
    `[v1][v2][v3][v4][v5][v6]concat=n=6:v=1:a=0[vout]`,
  ].join(';')

  console.log('1/4 Building 55.5s 1080x1920 B-roll base track...')
  await execFileAsync(ffmpegPath, [
    '-y',
    '-stream_loop', '-1', '-i', b1,
    '-stream_loop', '-1', '-i', b2,
    '-stream_loop', '-1', '-i', b3,
    '-stream_loop', '-1', '-i', b5,
    '-filter_complex', filter,
    '-map', '[vout]',
    '-c:v', 'libx264',
    '-preset', 'fast',
    '-crf', '18',
    '-pix_fmt', 'yuv420p',
    baseMp4,
  ])
}

async function bundleUi() {
  console.log('2/4 Bundling React 3D UI & kinetic typography composition...')
  const outJs = path.join(TMP_DIR, 'bundle.js')
  await esbuild.build({
    entryPoints: [path.join(TOOLS_DIR, 'cinematic', 'entry.jsx')],
    bundle: true,
    outfile: outJs,
    format: 'iife',
    jsx: 'automatic',
    define: { 'process.env.NODE_ENV': '"production"' },
  })
  const iconB64 = fs.readFileSync(path.join(REMOTION_PUBLIC, 'brand', 'Icon.png')).toString('base64')
  const logoB64 = fs.readFileSync(path.join(REMOTION_PUBLIC, 'brand', 'logo.png')).toString('base64')
  const jsCode = fs.readFileSync(outJs, 'utf8')
  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<style>
  html, body, #root { margin: 0; padding: 0; width: 1080px; height: 1920px; overflow: hidden; background: transparent; }
</style>
</head>
<body>
<div id="root"></div>
<script>
window.__ASSETS__ = {
  iconDataUri: "data:image/png;base64,${iconB64}",
  logoDataUri: "data:image/png;base64,${logoB64}"
};
</script>
<script>${jsCode}</script>
</body>
</html>`
  const htmlPath = path.join(TMP_DIR, 'index.html')
  fs.writeFileSync(htmlPath, html, 'utf8')
  return htmlPath
}

async function main() {
  const baseMp4 = path.join(TMP_DIR, 'base-broll.mp4')
  const masterAudioWav = path.join(REMOTION_PUBLIC, 'audio', 'Day-01-master-audio.wav')
  const outMp4 = path.join(ROOT, '04-Rendered-Videos', 'Week-01', 'Day-01-Your-Business-Needs-A-Website.mp4')

  if (!fs.existsSync(baseMp4) || fs.statSync(baseMp4).size < 1000000) {
    await buildBaseBroll(baseMp4)
  } else {
    console.log('1/4 Reusing cached base-broll.mp4...')
  }
  const htmlPath = await bundleUi()

  const chromeExe = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  const edgeExe = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  const executablePath = fs.existsSync(chromeExe) ? chromeExe : edgeExe

  console.log('3/4 Launching headless Chrome & streaming 1665 frames to FFmpeg...')
  const browser = await puppeteer.launch({
    executablePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  })

  const openPage = async () => {
    const p = await browser.newPage()
    await p.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 })
    await p.goto(`file:///${htmlPath.replace(/\\/g, '/')}`, { waitUntil: 'load' })
    return p
  }

  let page = await openPage()

  const ff = spawn(
    ffmpegPath,
    [
      '-y',
      '-i', baseMp4,
      '-f', 'image2pipe',
      '-vcodec', 'png',
      '-framerate', '30',
      '-i', 'pipe:0',
      '-i', masterAudioWav,
      '-filter_complex', '[0:v][1:v]overlay=0:0:shortest=1[vout]',
      '-map', '[vout]',
      '-map', '2:a',
      '-c:v', 'libx264',
      '-preset', 'medium',
      '-crf', '20',
      '-pix_fmt', 'yuv420p',
      '-c:a', 'aac',
      '-b:a', '192k',
      '-movflags', '+faststart',
      '-shortest',
      outMp4,
    ],
    { stdio: ['pipe', 'inherit', 'pipe'] }
  )

  let ffErr = ''
  ff.stderr.on('data', (d) => {
    ffErr += d.toString()
  })

  const totalFrames = 1665
  for (let f = 0; f < totalFrames; f++) {
    if (f > 0 && f % 400 === 0) {
      await page.close()
      page = await openPage()
    }
    await page.evaluate((frame) => {
      window.__setFrame(frame)
    }, f)
    const pngBuf = await page.screenshot({ type: 'png', omitBackground: true })
    const ok = ff.stdin.write(pngBuf)
    if (!ok) {
      await new Promise((resolve) => ff.stdin.once('drain', resolve))
    }
    if (f % 150 === 0 || f === totalFrames - 1) {
      console.log(`Rendered frame ${f + 1}/${totalFrames} (${Math.round(((f + 1) / totalFrames) * 100)}%)`)
    }
  }
  ff.stdin.end()

  const exitCode = await new Promise((resolve) => ff.on('close', resolve))
  await browser.close()

  if (exitCode !== 0) {
    throw new Error(`FFmpeg exited with ${exitCode}: ${ffErr.slice(-800)}`)
  }
  console.log('4/4 DONE ->', outMp4)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
