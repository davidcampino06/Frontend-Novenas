import { useMemo, useState } from 'react'
import { Music2, Play, Search } from 'lucide-react'
import PageTitle from '../components/PageTitle'
import { songs } from '../data/songs'

const normalize = (value: string) => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export default function SongsPage() {
  const [search, setSearch] = useState('')
  const visible = useMemo(() => songs.filter((title) => normalize(title).includes(normalize(search))), [search])

  return (
    <div className="page">
      <PageTitle eyebrow="MÚSICA PARA COMPARTIR" title="Villancicos" copy="Las canciones que hacen que la casa se sienta como Navidad." />
      <div className="search-wrap"><Search size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar villancico..." /></div>
      {visible.length === 0 && <p className="heading-copy">No encontramos ese villancico.</p>}
      <div className="songs-grid">
        {visible.map((title) => (
          <div className="song-card" key={title}>
            <div className="song-art"><Music2 size={25} /></div>
            <div className="song-info"><strong>{title}</strong><span>Villancico</span></div>
            <a className="play-button" href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${title} villancico`)}`} target="_blank" rel="noreferrer" aria-label={`Escuchar ${title}`}><Play size={11} fill="currentColor" /></a>
          </div>
        ))}
      </div>
    </div>
  )
}
