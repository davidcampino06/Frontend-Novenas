import { useEffect, useState } from 'react'
import { Music2, VolumeX } from 'lucide-react'
import { christmasMusic } from '../../audio/christmasMusic'

export default function MusicToggle() {
  const [playing, setPlaying] = useState(christmasMusic.playing)
  useEffect(() => christmasMusic.subscribe(setPlaying), [])

  return (
    <button className={`music-toggle ${playing ? 'on' : ''}`} onClick={() => christmasMusic.toggle()} aria-label={playing ? 'Silenciar música' : 'Poner música navideña'} title={playing ? 'Silenciar música' : 'Poner música navideña'}>
      {playing ? <><span className="eq"><i /><i /><i /></span><Music2 size={16} /></> : <VolumeX size={16} />}
    </button>
  )
}
