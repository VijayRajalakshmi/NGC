import fs from 'fs'
import path from 'path'
import { execFile, spawn } from 'child_process'
import { promisify } from 'util'
import esbuild from 'esbuild'
import puppeteer from 'puppeteer-core'
import ffmpegPath from 'ffmpeg-static'
import { weeks12 } from '../weeks12.mjs'
import { weeks34 } from '../weeks34.mjs'
import { DAY_COMMERCIAL_CONFIG } from './dayConfigs.mjs'
import { ensureVoiceover, getAudioDuration, buildMasterAudio } from './audioEngine.mjs'

const execFileAsync = promisify(execFile)
const TOOLS_DIR = path.resolve(import.meta.dirname, '..')
const ROOT = path.resolve(TOOLS_DIR, '..')
const BROLL_DIR = path.join(ROOT, '03-Generated-Assets', 'B-Roll')
const BRAND_DIR = path.join(ROOT, '01-Brand-Assets', 'Company-Logo')
const BUILD_DIR = path.join(import.meta.dirname, '_build')
fs.mkdirSync(BUILD_DIR, { recursive: true })

const ALL_DAYS = [...weeks12, ...weeks34]

async function buildBaseBroll({ brollFiles, actFrames, outBaseMp4 }) {
  const [f1, f2, f3, f4, f5] = actFrames
  const d1 = (f1 / 30).toFixed(2)
  const d2 = ((f2 - f1) / 30).toFixed(2)
  const d3 = ((f3 - f2) / 30).toFixed(2)
  const d4 = ((f4 - f3) / 30).toFixed(2)
  const d5 = ((f5 - f4) / 30).toFixed(2)

  const b1 = path.join(BROLL_DIR, brollFiles[0])
  const b2 = path.join(BROLL_DIR, brollFiles[1])
  const b3 = path.join(BROLL_DIR, brollFiles[2])

  const filter = [
    // Act 1: B-roll #1 with gentle zoom-in camera feel
    `[0:v]fps=30,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,trim=end_frame=${f1},setpts=PTS-STARTPTS[v1]`,
    // Act 2: B-roll #2
    `[1:v]fps=30,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,trim=end_frame=${f2 - f1},setpts=PTS-STARTPTS[v2]`,
    // Act 3: Dark studio backing (covered by React 3D/UI demo)
    `color=c=#0F172A:s=1080x1920:r=30:d=${d3},setsar=1,trim=end_frame=${f3 - f2},setpts=PTS-STARTPTS[v3]`,
    // Act 4: B-roll #3
    `[2:v]fps=30,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,trim=end_frame=${f4 - f3},setpts=PTS-STARTPTS[v4]`,
    // Act 5: Brand outro backing
    `color=c=#FAFBFF:s=1080x1920:r=30:d=${d5},setsar=1,trim=end_frame=${f5 - f4},setpts=PTS-STARTPTS[v5]`,
    `[v1][v2][v3][v4][v5]concat=n=5:v=1:a=0[vout]`,
  ].join(';')

  await execFileAsync(ffmpegPath, [
    '-y',
    '-stream_loop', '-1', '-i', b1,
    '-stream_loop', '-1', '-i', b2,
    '-stream_loop', '-1', '-i', b3,
    '-filter_complex', filter,
    '-map', '[vout]',
    '-c:v', 'libx264',
    '-preset', 'ultrafast',
    '-crf', '18',
    '-pix_fmt', 'yuv420p',
    outBaseMp4,
  ])
}

async function bundleCommercialJs() {
  const outJs = path.join(BUILD_DIR, 'commercial-bundle.js')
  await esbuild.build({
    entryPoints: [path.join(import.meta.dirname, 'entry.jsx')],
    bundle: true,
    outfile: outJs,
    format: 'iife',
    jsx: 'automatic',
    define: { 'process.env.NODE_ENV': '"production"' },
  })
  return {
    jsCode: fs.readFileSync(outJs, 'utf8'),
    iconDataUri: 'data:image/png;base64,' + fs.readFileSync(path.join(BRAND_DIR, 'Icon.png')).toString('base64'),
    logoDataUri: 'data:image/png;base64,' + fs.readFileSync(path.join(BRAND_DIR, 'logo.png')).toString('base64'),
  }
}

async function generateContactSheet(mp4Path, outPng, durationSec) {
  const step = Math.max(2, (durationSec - 2) / 5.5)
  await execFileAsync(ffmpegPath, [
    '-y',
    '-i', mp4Path,
    '-vf', `fps=1/${step.toFixed(2)},scale=360:640,tile=3x2`,
    '-frames:v', '1',
    outPng,
  ])
}

async function renderOneDay({ dayObj, bundleAssets, executablePath }) {
  const dayNum = dayObj.day
  const dayStr = `Day-${String(dayNum).padStart(2, '0')}`
  const cfg = DAY_COMMERCIAL_CONFIG[dayNum]
  const dayOutDir = path.join(ROOT, '04-Rendered-Videos', dayStr)
  fs.mkdirSync(dayOutDir, { recursive: true })
  const outMp4 = path.join(dayOutDir, `${dayObj.slug}.mp4`)
  const contactSheet = path.join(dayOutDir, 'contact-sheet.png')

  if (fs.existsSync(outMp4) && fs.statSync(outMp4).size > 500000 && !process.argv.includes('--force')) {
    console.log(`Skipping ${dayStr} (already rendered)`)
    return
  }

  const browser = await puppeteer.launch({
    executablePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  })

  try {
    console.log(`\n=== Rendering ${dayStr}: ${dayObj.title} ===`)
  const voiceMp3 = await ensureVoiceover(dayObj, ROOT)
  const rawDur = await getAudioDuration(voiceMp3)
  const totalSec = Math.max(34, Math.min(56, Number((rawDur + 4.2).toFixed(2))))
  const totalFrames = Math.round(totalSec * 30)

  // 5-Act pacing: 18% Hook | 24% Context | 30% Interactive Demo | 17% Outcome | 11% (~4s) Outro
  const f1 = Math.round(totalFrames * 0.18)
  const f2 = Math.round(totalFrames * 0.42)
  const f3 = Math.round(totalFrames * 0.72)
  const f4 = Math.max(f3 + 60, totalFrames - 120) // ~4.0s outro
  const f5 = totalFrames
  const actFrames = [f1, f2, f3, f4, f5]
  const actTimes = actFrames.map((f) => f / 30)

  const masterWav = path.join(BUILD_DIR, `${dayStr}-master.wav`)
  await buildMasterAudio({
    voiceMp3,
    outWav: masterWav,
    durationSec: totalSec,
    musicTheme: cfg.music,
    actTimes,
  })

  const baseMp4 = path.join(BUILD_DIR, `${dayStr}-base.mp4`)
  await buildBaseBroll({ brollFiles: cfg.broll, actFrames, outBaseMp4: baseMp4 })

  const payload = {
    dayObj,
    cfg,
    actFrames,
    totalFrames,
    iconDataUri: bundleAssets.iconDataUri,
    logoDataUri: bundleAssets.logoDataUri,
  }
  const htmlPath = path.join(BUILD_DIR, `${dayStr}.html`)
  fs.writeFileSync(
    htmlPath,
    `<!DOCTYPE html><html><head><meta charset="utf-8"/><style>html,body,#root{margin:0;padding:0;width:1080px;height:1920px;overflow:hidden;background:transparent;}</style></head><body><div id="root"></div><script>window.__PAYLOAD__=${JSON.stringify(payload)};</script><script>${bundleAssets.jsCode}</script></body></html>`,
    'utf8'
  )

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
      '-i', masterWav,
      '-filter_complex', '[0:v][1:v]overlay=0:0:shortest=1[vout]',
      '-map', '[vout]',
      '-map', '2:a',
      '-c:v', 'libx264',
      '-preset', 'medium',
      '-crf', '21',
      '-pix_fmt', 'yuv420p',
      '-c:a', 'aac',
      '-b:a', '192k',
      '-movflags', '+faststart',
      '-shortest',
      outMp4,
    ],
    { stdio: ['pipe', 'ignore', 'pipe'] }
  )

  let ffErr = ''
  ff.stderr.on('data', (d) => (ffErr += d.toString()))

  for (let f = 0; f < totalFrames; f++) {
    if (f > 0 && f % 350 === 0) {
      await page.close()
      page = await openPage()
    }
    await page.evaluate((fr) => window.__setFrame(fr), f)
    const pngBuf = await page.screenshot({ type: 'png', omitBackground: true })
    if (!ff.stdin.write(pngBuf)) {
      await new Promise((r) => ff.stdin.once('drain', r))
    }
    if (f % 200 === 0 || f === totalFrames - 1) {
      console.log(`${dayStr}: frame ${f + 1}/${totalFrames}`)
    }
  }
  ff.stdin.end()
  const code = await new Promise((r) => ff.on('close', r))
  await page.close()

  if (code !== 0) {
    throw new Error(`FFmpeg failed for ${dayStr} (${code}): ${ffErr.slice(-500)}`)
  }

    await generateContactSheet(outMp4, contactSheet, totalSec)
    fs.rmSync(baseMp4, { force: true })
    fs.rmSync(masterWav, { force: true })
    fs.rmSync(htmlPath, { force: true })
    console.log(`Completed ${dayStr} (${totalSec}s) -> ${outMp4}`)
  } finally {
    await browser.close()
  }
}

async function main() {
  const args = process.argv.slice(2)
  const dayArg = args.find((a) => a.startsWith('--day='))
  const fromArg = args.find((a) => a.startsWith('--from='))
  const toArg = args.find((a) => a.startsWith('--to='))

  let targets = ALL_DAYS.filter((d) => d.day >= 2)
  if (dayArg) {
    const n = Number(dayArg.split('=')[1])
    targets = ALL_DAYS.filter((d) => d.day === n)
  } else if (fromArg || toArg) {
    const f = fromArg ? Number(fromArg.split('=')[1]) : 2
    const t = toArg ? Number(toArg.split('=')[1]) : 30
    targets = ALL_DAYS.filter((d) => d.day >= f && d.day <= t)
  }

  const bundleAssets = await bundleCommercialJs()
  const chromeExe = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  const edgeExe = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  const executablePath = fs.existsSync(chromeExe) ? chromeExe : edgeExe

  for (const dayObj of targets) {
    await renderOneDay({ dayObj, bundleAssets, executablePath })
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
