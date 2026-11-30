import { useMemo, useState } from 'react'
import { Play, Search } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import { songs } from '../data/songs'

const normalize = (value: string) => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const colors = ['berry', 'gold', 'pine', 'ice', 'mint', 'cocoa']

export default function SongsPage() {
  const [search, setSearch] = useState('')
  const visible = useMemo(() => songs.filter((title) => normalize(title).includes(normalize(search))), [search])

  return (
    <div className="page">
      <SectionHeader sectionKey="villancicos" subtitle="Toca una canción para escucharla y cantarla en familia." />
      <div className="search">
        <Search size={18} />
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar villancico…" />
      </div>
      {visible.length === 0 && <p className="empty">No encontramos ese villancico.</p>}
      <div className="songs">
        {visible.map((title, index) => (
          <a key={title} className={`song tone-${colors[index % colors.length]}`} href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${title} villancico`)}`} target="_blank" rel="noreferrer">
            <span className="song-num">{String(index + 1).padStart(2, '0')}</span>
            <span className="song-title">{title}</span>
            <span className="song-play"><Play size={15} fill="currentColor" /></span>
          </a>
        ))}
      </div>
    </div>
  )
}
