import { useEffect, useMemo, useState } from 'react'
import { FileText, Pause, Play, Search } from 'lucide-react'
import type { Track } from '../audio/christmasMusic'
import { christmasMusic } from '../audio/christmasMusic'
import SectionHeader from '../components/ui/SectionHeader'
import LyricsSheet from '../components/LyricsSheet'
import { lyricsFor } from '../data/lyrics'
import { songs } from '../data/songs'

const normalize = (value: string) => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const colors = ['berry', 'gold', 'pine', 'ice', 'mint', 'cocoa']

export default function SongsPage() {
  const [search, setSearch] = useState('')
  const [player, setPlayer] = useState(christmasMusic.state)
  const [reading, setReading] = useState<Track | null>(null)
  useEffect(() => christmasMusic.subscribe(setPlayer), [])
  const visible = useMemo(() => songs.filter((song) => normalize(`${song.title} ${song.artist}`).includes(normalize(search))), [search])

  return (
    <div className="page">
      <SectionHeader sectionKey="villancicos" subtitle="Toca una canción y suena aquí mismo. En los tradicionales, toca Letra para cantar todos juntos." />
      <div className="search">
        <Search size={18} />
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar villancico o artista…" />
      </div>
      {visible.length === 0 && <p className="empty">No encontramos ese villancico.</p>}
      <div className="songs">
        {visible.map((song, index) => {
          const playing = player.open && player.track.youtubeId === song.youtubeId
          return (
            <div key={song.youtubeId} className={`song tone-${colors[index % colors.length]} ${playing ? 'playing' : ''}`}>
              <button className="song-main" onClick={() => (playing ? christmasMusic.stop(false) : christmasMusic.play(song))} aria-label={playing ? `Pausar ${song.title}` : `Reproducir ${song.title}`}>
                <span className="song-num">{playing ? <span className="eq"><i /><i /><i /></span> : String(index + 1).padStart(2, '0')}</span>
                <span className="song-text"><span className="song-title">{song.title}</span><small>{song.artist}</small></span>
                <span className="song-play">{playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}</span>
              </button>
              {lyricsFor(song.title) && (
                <button className="song-lyrics" onClick={() => setReading(song)} aria-label={`Ver la letra de ${song.title}`} title="Ver letra"><FileText size={16} /> Letra</button>
              )}
            </div>
          )
        })}
      </div>
      {reading && <LyricsSheet song={reading} playing={player.open && player.track.youtubeId === reading.youtubeId} onClose={() => setReading(null)} />}
    </div>
  )
}
