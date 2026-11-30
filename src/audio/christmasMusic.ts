/**
 * Estado del reproductor de música navideña.
 * Las canciones se reproducen con el reproductor oficial de YouTube (videos publicados por
 * sus artistas o disqueras), así que la app no guarda ni copia ningún archivo de audio.
 */

export type Track = { title: string; artist: string; youtubeId: string }

export const WELCOME_SONG: Track = { title: "Rockin' Around The Christmas Tree", artist: 'Brenda Lee', youtubeId: 'TFsZy9t-qDc' }

const STORAGE_KEY = 'novena-music-muted'

type State = { open: boolean; track: Track }

class MusicPlayerState {
  state: State = { open: false, track: WELCOME_SONG }
  private listeners = new Set<(state: State) => void>()

  private get mutedByUser(): boolean {
    try {
      return localStorage.getItem(STORAGE_KEY) === '1'
    } catch {
      return false
    }
  }

  private remember(muted: boolean) {
    try {
      localStorage.setItem(STORAGE_KEY, muted ? '1' : '0')
    } catch {
      // Sin almacenamiento disponible.
    }
  }

  subscribe(listener: (state: State) => void) {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  private set(next: Partial<State>) {
    this.state = { ...this.state, ...next }
    for (const listener of this.listeners) listener(this.state)
  }

  /** Reproduce una canción (la de bienvenida si no se indica otra). */
  play(track: Track = this.state.track) {
    this.remember(false)
    this.set({ open: true, track })
  }

  /** Cierra el reproductor. Si lo cierra el usuario, la próxima vez no se abre solo. */
  stop(rememberMuted = true) {
    if (rememberMuted) this.remember(true)
    this.set({ open: false, track: WELCOME_SONG })
  }

  toggle() {
    if (this.state.open) this.stop()
    else this.play(WELCOME_SONG)
  }

  /**
   * Abre la canción de bienvenida salvo que el usuario la haya apagado antes.
   * Debe llamarse dentro de un clic o toque: los navegadores no dejan sonar música sin uno.
   */
  autoStart() {
    if (!this.mutedByUser && !this.state.open) this.set({ open: true, track: WELCOME_SONG })
  }
}

export const christmasMusic = new MusicPlayerState()
