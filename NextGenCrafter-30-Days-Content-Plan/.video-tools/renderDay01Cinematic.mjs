import fs from 'fs'
import path from 'path'
import { execFile } from 'child_process'
import { promisify } from 'util'
import ffmpegPath from 'ffmpeg-static'
import { bundle } from '@remotion/bundler'
import { renderMedia, selectComposition } from '@remotion/renderer'

const execFileAsync = promisify(execFile)
const TOOLS_DIR = import.meta.dirname
const ROOT = path.resolve(TOOLS_DIR, '..')
const REMOTION_DIR = path.join(TOOLS_DIR, 'remotion')
const AUDIO_PUBLIC_DIR = path.join(REMOTION_DIR, 'public', 'audio')
fs.mkdirSync(AUDIO_PUBLIC_DIR, { recursive: true })

function writeStereoWav(filePath, durationSec, renderSample) {
  const sampleRate = 44100
  const numSamples = Math.floor(sampleRate * durationSec)
  const buf = Buffer.alloc(44 + numSamples * 4)
  buf.write('RIFF', 0)
  buf.writeUInt32LE(36 + numSamples * 4, 4)
  buf.write('WAVE', 8)
  buf.write('fmt ', 12)
  buf.writeUInt32LE(16, 16)
  buf.writeUInt16LE(1, 20)
  buf.writeUInt16LE(2, 22)
  buf.writeUInt32LE(sampleRate, 24)
  buf.writeUInt32LE(sampleRate * 4, 28)
  buf.writeUInt16LE(4, 32)
  buf.writeUInt16LE(16, 34)
  buf.write('data', 36)
  buf.writeUInt32LE(numSamples * 4, 40)

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate
    const [l, r] = renderSample(t, i)
    const cl = Math.max(-1, Math.min(1, l))
    const cr = Math.max(-1, Math.min(1, r))
    buf.writeInt16LE(Math.round(cl * 32767), 44 + i * 4)
    buf.writeInt16LE(Math.round(cr * 32767), 44 + i * 4 + 2)
  }
  fs.writeFileSync(filePath, buf)
}

function buildSoundDesignWav(outPath, durationSec = 55.5) {
  const chords = [
    [220.0, 277.18, 329.63, 440.0],
    [196.0, 246.94, 293.66, 392.0],
    [174.61, 220.0, 261.63, 349.23],
    [164.81, 196.0, 246.94, 329.63],
  ]
  const whooshTimes = [10.4, 21.2, 29.5, 38.1, 45.0]
  const clickTimes = [24.15]
  const chimeTime = 41.6
  const swellTime = 45.0

  // Deterministic pseudo-noise for smooth whooshes
  let seed = 1337
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 1073741823.5 - 1
  }

  writeStereoWav(outPath, durationSec, (t) => {
    // 1. Warm modern tech music bed + gentle sub-pulse
    const chordIdx = Math.floor(t / 4) % chords.length
    const freqs = chords[chordIdx]
    let pad = 0
    for (const f of freqs) {
      pad += Math.sin(2 * Math.PI * f * t) * 0.08
    }
    const subPulse = Math.sin(2 * Math.PI * (freqs[0] / 2) * t) * (0.12 + 0.08 * Math.sin(2 * Math.PI * 2 * t))
    const fadeOut = t > 52 ? Math.max(0, (55.5 - t) / 3.5) : 1
    let bed = (pad + subPulse) * 0.22 * fadeOut

    // 2. Whoosh transitions
    let sfxL = 0
    let sfxR = 0
    const n = rand()
    for (const wt of whooshTimes) {
      const dt = t - wt
      if (dt >= -0.25 && dt <= 0.35) {
        const env = Math.exp(-Math.pow(dt * 7, 2))
        const sweep = Math.sin(2 * Math.PI * (180 + (dt + 0.25) * 900) * t) * 0.14
        sfxL += (n * 0.12 + sweep) * env
        sfxR += (n * 0.12 + sweep) * env
      }
    }

    // 3. UI Click SFX
    for (const ct of clickTimes) {
      const dt = t - ct
      if (dt >= 0 && dt <= 0.06) {
        const env = Math.exp(-dt * 95)
        const click = Math.sin(2 * Math.PI * 1650 * dt) * env * 0.35
        sfxL += click
        sfxR += click
      }
    }

    // 4. WhatsApp Notification Chime (two-tone ascending)
    const cdt = t - chimeTime
    if (cdt >= 0 && cdt <= 0.65) {
      const tone1 = cdt < 0.14 ? Math.sin(2 * Math.PI * 880 * cdt) * Math.exp(-cdt * 12) : 0
      const tone2 = cdt >= 0.11 ? Math.sin(2 * Math.PI * 1318.5 * (cdt - 0.11)) * Math.exp(-(cdt - 0.11) * 7) : 0
      const chime = (tone1 + tone2) * 0.32
      sfxL += chime
      sfxR += chime
    }

    // 5. Logo Reveal Warm Swell
    const sdt = t - swellTime
    if (sdt >= 0 && sdt <= 1.8) {
      const env = Math.sin((Math.PI * sdt) / 1.8)
      const swell = (Math.sin(2 * Math.PI * 220 * sdt) + 0.5 * Math.sin(2 * Math.PI * 330 * sdt)) * env * 0.16
      sfxL += swell
      sfxR += swell
    }

    return [bed + sfxL, bed + sfxR]
  })
}

async function main() {
  const voiceMp3 = path.join(ROOT, '03-Generated-Assets', 'Voiceovers', 'Day-01.mp3')
  const bedAndSfxWav = path.join(AUDIO_PUBLIC_DIR, 'Day-01-bed-sfx.wav')
  const masterAudioWav = path.join(AUDIO_PUBLIC_DIR, 'Day-01-master-audio.wav')
  const outMp4 = path.join(ROOT, '04-Rendered-Videos', 'Week-01', 'Day-01-Your-Business-Needs-A-Website.mp4')

  console.log('1/4 Synthesizing music bed & synchronized SFX...')
  buildSoundDesignWav(bedAndSfxWav, 55.5)

  console.log('2/4 Mixing dominant voiceover + music bed + SFX via FFmpeg...')
  await execFileAsync(ffmpegPath, [
    '-y',
    '-i',
    voiceMp3,
    '-i',
    bedAndSfxWav,
    '-filter_complex',
    '[0:a]volume=1.35,aresample=44100[vo];[1:a]volume=0.85,aresample=44100[sfx];[vo][sfx]amix=inputs=2:duration=longest:dropout_transition=2:normalize=0[out]',
    '-map',
    '[out]',
    '-t',
    '55.5',
    '-c:a',
    'pcm_s16le',
    masterAudioWav,
  ])

  console.log('3/4 Bundling Remotion composition...')
  const bundleLocation = await bundle({
    entryPoint: path.join(REMOTION_DIR, 'src', 'index.js'),
    publicDir: path.join(REMOTION_DIR, 'public'),
  })

  const chromeExe = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  const edgeExe = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  const browserExecutable = fs.existsSync(chromeExe) ? chromeExe : edgeExe

  console.log('4/4 Rendering Day 01 Cinematic MP4 (1080x1920, 30fps, H.264/AAC)...')
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: 'Day01Cinematic',
    browserExecutable,
  })

  await renderMedia({
    composition,
    serveUrl: bundleLocation,
    codec: 'h264',
    pixelFormat: 'yuv420p',
    outputLocation: outMp4,
    browserExecutable,
    concurrency: 2,
    onProgress: ({ progress }) => {
      const pct = Math.round(progress * 100)
      if (pct % 10 === 0) process.stdout.write(`Render progress: ${pct}%\n`)
    },
  })

  console.log('DONE ->', outMp4)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
