/**
 * Música navideña generada en el navegador con la Web Audio API (sin archivos de audio).
 * Melodía: estribillo de "Jingle Bells" (James Lord Pierpont, 1857), de dominio público.
 *
 * Los navegadores solo permiten sonar después de un clic del usuario, por eso
 * la música arranca al iniciar sesión o al tocar el botón de la campana.
 */

const NOTE: Record<string, number> = {
  C3: 130.81, G2: 98.0, F2: 87.31, D3: 146.83, A2: 110.0,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99,
}

// [nota, duración en tiempos]
const A_PHRASE: [string, number][] = [
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
  ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5], ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
]
const MELODY: [string, number][] = [
  ...A_PHRASE,
  ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2],
  ...A_PHRASE,
  ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4],
]
// Bajo: una nota por compás (4 tiempos)
const BASS = ['C3', 'C3', 'C3', 'C3', 'F2', 'C3', 'D3', 'G2', 'C3', 'C3', 'C3', 'C3', 'F2', 'C3', 'G2', 'C3']

const BEAT = 0.3 // segundos por tiempo
const STORAGE_KEY = 'novena-music-muted'

class ChristmasMusic {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private timer: number | null = null
  private listeners = new Set<(playing: boolean) => void>()
  playing = false

  get muted(): boolean {
    try {
      return localStorage.getItem(STORAGE_KEY) === '1'
    } catch {
      return false
    }
  }

  private setMuted(value: boolean) {
    try {
      localStorage.setItem(STORAGE_KEY, value ? '1' : '0')
    } catch {
      // Sin almacenamiento: la preferencia dura solo esta visita.
    }
  }

  subscribe(listener: (playing: boolean) => void) {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  private emit() {
    for (const listener of this.listeners) listener(this.playing)
  }

  /** Sonido tipo campanita: dos osciladores con caída rápida. */
  private bell(freq: number, start: number, length: number, volume: number) {
    const ctx = this.ctx!
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, start)
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015)
    gain.gain.exponentialRampToValueAtTime(0.0001, start + Math.max(length, 0.35) * 1.6)
    gain.connect(this.master!)
    for (const [type, mult, level] of [['sine', 1, 1], ['triangle', 2, 0.25]] as const) {
      const osc = ctx.createOscillator()
      const oscGain = ctx.createGain()
      osc.type = type
      osc.frequency.value = freq * mult
      oscGain.gain.value = level
      osc.connect(oscGain).connect(gain)
      osc.start(start)
      osc.stop(start + Math.max(length, 0.35) * 1.7)
    }
  }

  /** Cascabel: ruido filtrado muy corto. */
  private sleighBell(start: number) {
    const ctx = this.ctx!
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.12, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3
    const source = ctx.createBufferSource()
    source.buffer = buffer
    const filter = ctx.createBiquadFilter()
    filter.type = 'highpass'
    filter.frequency.value = 6000
    const gain = ctx.createGain()
    gain.gain.value = 0.18
    source.connect(filter).connect(gain).connect(this.master!)
    source.start(start)
  }

  private scheduleLoop(startAt: number): number {
    let t = startAt
    for (const [note, beats] of MELODY) {
      this.bell(NOTE[note]!, t, beats * BEAT, 0.22)
      t += beats * BEAT
    }
    const totalBeats = MELODY.reduce((sum, [, beats]) => sum + beats, 0)
    BASS.forEach((note, bar) => {
      const barStart = startAt + bar * 4 * BEAT
      if (barStart < t) this.bell(NOTE[note]!, barStart, 4 * BEAT, 0.12)
    })
    for (let beat = 0; beat < totalBeats; beat += 1) this.sleighBell(startAt + beat * BEAT + BEAT / 2)
    return t
  }

  async play() {
    if (this.playing) return
    try {
      this.ctx ??= new AudioContext()
      await this.ctx.resume()
    } catch {
      return // El navegador no permite audio.
    }
    this.master = this.ctx.createGain()
    this.master.gain.value = 0.55
    this.master.connect(this.ctx.destination)
    this.playing = true
    this.setMuted(false)
    this.emit()

    let next = this.ctx.currentTime + 0.1
    const loop = () => {
      if (!this.playing || !this.ctx) return
      next = this.scheduleLoop(next) + BEAT * 2
      const waitMs = (next - this.ctx.currentTime - 1) * 1000
      this.timer = window.setTimeout(loop, Math.max(waitMs, 200))
    }
    loop()
  }

  stop(rememberMuted = true) {
    if (this.timer) window.clearTimeout(this.timer)
    this.timer = null
    if (this.master && this.ctx) {
      const master = this.master
      master.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.15)
      window.setTimeout(() => master.disconnect(), 800)
    }
    this.master = null
    this.playing = false
    if (rememberMuted) this.setMuted(true)
    this.emit()
  }

  toggle() {
    if (this.playing) this.stop()
    else void this.play()
  }

  /** Arranca la música al iniciar sesión, salvo que el usuario la haya silenciado antes. */
  playOnLogin() {
    if (!this.muted) void this.play()
  }
}

export const christmasMusic = new ChristmasMusic()
