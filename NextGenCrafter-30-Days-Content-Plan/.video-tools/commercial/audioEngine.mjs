import fs from 'fs'
import path from 'path'
import { execFile } from 'child_process'
import { promisify } from 'util'
import ffmpegPath from 'ffmpeg-static'
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts'

const execFileAsync = promisify(execFile)

const CHORD_THEMES = {
  corporate: [
    [220.0, 277.18, 329.63, 440.0],
    [196.0, 246.94, 293.66, 392.0],
    [174.61, 220.0, 261.63, 349.23],
    [164.81, 196.0, 246.94, 329.63],
  ],
  tech: [
    [261.63, 329.63, 392.0, 493.88],
    [220.0, 261.63, 329.63, 392.0],
    [196.0, 246.94, 293.66, 392.0],
    [246.94, 293.66, 369.99, 440.0],
  ],
  coding: [
    [196.0, 261.63, 329.63, 440.0],
    [220.0, 293.66, 349.23, 440.0],
    [174.61, 261.63, 329.63, 392.0],
    [164.81, 246.94, 293.66, 392.0],
  ],
  automation: [
    [233.08, 293.66, 349.23, 466.16],
    [207.65, 261.63, 311.13, 415.3],
    [196.0, 246.94, 293.66, 392.0],
    [174.61, 220.0, 261.63, 349.23],
  ],
  brand: [
    [220.0, 261.63, 329.63, 493.88],
    [174.61, 220.0, 261.63, 392.0],
    [196.0, 246.94, 329.63, 440.0],
    [164.81, 220.0, 293.66, 392.0],
  ],
}

export async function ensureVoiceover(dayObj, rootDir) {
  const dayStr = `Day-${String(dayObj.day).padStart(2, '0')}`
  const outMp3 = path.join(rootDir, '03-Generated-Assets', 'Voiceovers', `${dayStr}.mp3`)
  fs.mkdirSync(path.dirname(outMp3), { recursive: true })
  if (fs.existsSync(outMp3) && fs.statSync(outMp3).size > 10000) {
    return outMp3
  }
  const fullText = dayObj.scenes.map((s) => s.narration).join(' ')
  const voiceName = dayObj.day % 2 === 1 ? 'en-IN-PrabhatNeural' : 'en-IN-NeerjaNeural'
  const tmpDir = path.join(rootDir, '03-Generated-Assets', 'Voiceovers', `_tmp_${dayStr}`)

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

export async function getAudioDuration(filePath) {
  try {
    await execFileAsync(ffmpegPath, ['-i', filePath])
  } catch (err) {
    const m = String(err.stderr || '').match(/Duration:\s*(\d+):(\d+):(\d+\.\d+)/)
    if (m) {
      return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3])
    }
  }
  return 38
}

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
    const [l, r] = renderSample(t)
    const cl = Math.max(-1, Math.min(1, l))
    const cr = Math.max(-1, Math.min(1, r))
    buf.writeInt16LE(Math.round(cl * 32767), 44 + i * 4)
    buf.writeInt16LE(Math.round(cr * 32767), 44 + i * 4 + 2)
  }
  fs.writeFileSync(filePath, buf)
}

export async function buildMasterAudio({ voiceMp3, outWav, durationSec, musicTheme = 'corporate', actTimes }) {
  const bedWav = outWav.replace('.wav', '-bed.wav')
  const chords = CHORD_THEMES[musicTheme] || CHORD_THEMES.corporate
  const whooshTimes = actTimes.slice(1)
  const clickTimes = [actTimes[2] + 1.8, actTimes[2] + 4.1]
  const chimeTime = actTimes[3] + 2.2
  const swellTime = actTimes[4]

  let seed = 4242
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 1073741823.5 - 1
  }

  writeStereoWav(bedWav, durationSec, (t) => {
    const chordIdx = Math.floor(t / 3.5) % chords.length
    const freqs = chords[chordIdx]
    let pad = 0
    for (const f of freqs) pad += Math.sin(2 * Math.PI * f * t) * 0.075
    const pulseRate = musicTheme === 'coding' ? 4 : musicTheme === 'automation' ? 3 : 2
    const subPulse = Math.sin(2 * Math.PI * (freqs[0] / 2) * t) * (0.11 + 0.08 * Math.sin(2 * Math.PI * pulseRate * t))
    const fadeOut = t > durationSec - 2.5 ? Math.max(0, (durationSec - t) / 2.5) : 1
    const bed = (pad + subPulse) * 0.21 * fadeOut

    let sfx = 0
    const n = rand()
    for (const wt of whooshTimes) {
      const dt = t - wt
      if (dt >= -0.22 && dt <= 0.32) {
        const env = Math.exp(-Math.pow(dt * 7.5, 2))
        const sweep = Math.sin(2 * Math.PI * (190 + (dt + 0.22) * 880) * t) * 0.13
        sfx += (n * 0.11 + sweep) * env
      }
    }
    for (const ct of clickTimes) {
      const dt = t - ct
      if (dt >= 0 && dt <= 0.055) {
        sfx += Math.sin(2 * Math.PI * 1700 * dt) * Math.exp(-dt * 95) * 0.32
      }
    }
    const cdt = t - chimeTime
    if (cdt >= 0 && cdt <= 0.6) {
      const t1 = cdt < 0.13 ? Math.sin(2 * Math.PI * 880 * cdt) * Math.exp(-cdt * 12) : 0
      const t2 = cdt >= 0.1 ? Math.sin(2 * Math.PI * 1318.5 * (cdt - 0.1)) * Math.exp(-(cdt - 0.1) * 7) : 0
      sfx += (t1 + t2) * 0.28
    }
    const sdt = t - swellTime
    if (sdt >= 0 && sdt <= 1.6) {
      const env = Math.sin((Math.PI * sdt) / 1.6)
      sfx += (Math.sin(2 * Math.PI * 220 * sdt) + 0.5 * Math.sin(2 * Math.PI * 330 * sdt)) * env * 0.15
    }

    return [bed + sfx, bed + sfx]
  })

  await execFileAsync(ffmpegPath, [
    '-y',
    '-i', voiceMp3,
    '-i', bedWav,
    '-filter_complex',
    '[0:a]volume=1.35,aresample=44100[vo];[1:a]volume=0.85,aresample=44100[sfx];[vo][sfx]amix=inputs=2:duration=longest:dropout_transition=2:normalize=0[out]',
    '-map', '[out]',
    '-t', durationSec.toFixed(2),
    '-c:a', 'pcm_s16le',
    outWav,
  ])
  fs.rmSync(bedWav, { force: true })
}
