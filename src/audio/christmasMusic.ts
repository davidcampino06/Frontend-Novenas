/**
 * Estado del reproductor de música navideña.
 * La canción se reproduce con el reproductor oficial de YouTube (video oficial publicado
 * por el artista), así que no se guarda ni se copia ningún archivo de audio en la app.
 */

export const SONG = {
  title: "Rockin' Around The Christmas Tree",
  artist: 'Brenda Lee',
  youtubeId: 'TFsZy9t-qDc', // Video oficial · canal BrendaLeeVEVO
}

const STORAGE_KEY = 'novena-music-muted'

class MusicPlayerState {
  open = false
  private listeners = new Set<(open: boolean) => void>()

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

  subscribe(listener: (open: boolean) => void) {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  private set(open: boolean) {
    this.open = open
    for (const listener of this.listeners) listener(open)
  }

  play() {
    this.remember(false)
    this.set(true)
  }

  /** Cierra el reproductor. Si lo cierra el usuario, la próxima vez no se abre solo. */
  stop(rememberMuted = true) {
    if (rememberMuted) this.remember(true)
    this.set(false)
  }

  toggle() {
    if (this.open) this.stop()
    else this.play()
  }

  /** Se llama justo después del clic en "Entrar": ese clic permite que el navegador reproduzca con sonido. */
  playOnLogin() {
    if (!this.mutedByUser) this.set(true)
  }
}

export const christmasMusic = new MusicPlayerState()
