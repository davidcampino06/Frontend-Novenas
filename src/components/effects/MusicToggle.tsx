import { useEffect, useState } from 'react'
import { Music2, VolumeX } from 'lucide-react'
import { christmasMusic } from '../../audio/christmasMusic'

export default function MusicToggle() {
  const [open, setOpen] = useState(christmasMusic.state.open)
  useEffect(() => christmasMusic.subscribe((state) => setOpen(state.open)), [])

  return (
    <button className={`music-toggle ${open ? 'on' : ''}`} onClick={() => christmasMusic.toggle()} aria-label={open ? 'Quitar la música' : 'Poner música navideña'} title={open ? 'Quitar la música' : 'Poner música navideña'}>
      {open ? <><span className="eq"><i /><i /><i /></span><Music2 size={16} /></> : <VolumeX size={16} />}
    </button>
  )
}
