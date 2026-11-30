import { useEffect, useMemo, useState } from 'react'
import { Pause, Play, Search } from 'lucide-react'
import { christmasMusic } from '../audio/christmasMusic'
import SectionHeader from '../components/ui/SectionHeader'
import { songs } from '../data/songs'

const normalize = (value: string) => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const colors = ['berry', 'gold', 'pine', 'ice', 'mint', 'cocoa']

export default function SongsPage() {
  const [search, setSearch] = useState('')
  const [player, setPlayer] = useState(christmasMusic.state)
  useEffect(() => christmasMusic.subscribe(setPlayer), [])
  const visible = useMemo(() => songs.filter((song) => normalize(`${song.title} ${song.artist}`).includes(normalize(search))), [search])

  return (
    <div className="page">
      <SectionHeader sectionKey="villancicos" subtitle="Toca una canción y suena aquí mismo, en el reproductor flotante." />
      <div className="search">
        <Search size={18} />
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar villancico o artista…" />
      </div>
      {visible.length === 0 && <p className="empty">No encontramos ese villancico.</p>}
      <div className="songs">
        {visible.map((song, index) => {
          const playing = player.open && player.track.youtubeId === song.youtubeId
          return (
            <button key={song.youtubeId} className={`song tone-${colors[index % colors.length]} ${playing ? 'playing' : ''}`} onClick={() => (playing ? christmasMusic.stop(false) : christmasMusic.play(song))}>
              <span className="song-num">{playing ? <span className="eq"><i /><i /><i /></span> : String(index + 1).padStart(2, '0')}</span>
              <span className="song-text"><span className="song-title">{song.title}</span><small>{song.artist}</small></span>
              <span className="song-play">{playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
