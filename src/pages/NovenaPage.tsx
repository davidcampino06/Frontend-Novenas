import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play, Type } from 'lucide-react'
import { christmasMusic } from '../audio/christmasMusic'
import { songs } from '../data/songs'
import SectionHeader from '../components/ui/SectionHeader'
import { useNovenaData } from '../context/NovenaDataContext'
import { basicPrayers, commonPrayers, considerations, gozos, opening, type NovenaSection } from '../data/novenaContent'

const steps: { id: NovenaSection; label: string }[] = [
  { id: 'opening', label: 'Señal de la cruz' },
  { id: 'initial', label: 'Oración inicial' },
  { id: 'day', label: 'Consideración' },
  { id: 'mary', label: 'A la Virgen' },
  { id: 'jose', label: 'A San José' },
  { id: 'gozos', label: 'Gozos' },
  { id: 'child', label: 'Al Niño Jesús' },
  { id: 'songs', label: 'Villancicos' },
]

const FONT_KEY = 'novena-font-large'
const readFont = () => {
  try {
    return localStorage.getItem(FONT_KEY) === '1'
  } catch {
    return false
  }
}

function Paragraphs({ text }: { text: string }) {
  return <>{text.split('\n\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}</>
}

export default function NovenaPage() {
  const { today } = useNovenaData()
  const [day, setDay] = useState(today)
  const [step, setStep] = useState(0)
  const [large, setLarge] = useState(readFont)
  const [player, setPlayer] = useState(christmasMusic.state)
  useEffect(() => christmasMusic.subscribe(setPlayer), [])
  const current = steps[step]!
  const consideration = considerations.find((item) => item.day === day) ?? considerations[0]!
  const prayer = current.id === 'initial' || current.id === 'mary' || current.id === 'jose' || current.id === 'child' ? commonPrayers[current.id] : null

  function toggleFont() {
    const next = !large
    setLarge(next)
    try {
      localStorage.setItem(FONT_KEY, next ? '1' : '0')
    } catch {
      // Sin almacenamiento disponible.
    }
  }

  function go(to: number) {
    setStep(to)
    document.querySelector('.reader')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="page">
      <SectionHeader sectionKey="novena" title={`Día ${day}`} subtitle="Léanla juntos en orden, paso a paso." />

      <div className="day-picker" role="tablist" aria-label="Día de la novena">
        {considerations.map((item) => (
          <button key={item.day} role="tab" aria-selected={day === item.day} className={day === item.day ? 'selected' : ''} onClick={() => { setDay(item.day); setStep(0) }}>{item.day}</button>
        ))}
      </div>

      <div className="stepper">
        {steps.map((item, index) => (
          <button key={item.id} className={`step ${index === step ? 'active' : ''} ${index < step ? 'done' : ''}`} onClick={() => go(index)}>
            <span>{index + 1}</span>{item.label}
          </button>
        ))}
      </div>

      <article className={`reader card ${large ? 'large' : ''}`}>
        <div className="reader-top">
          <p className="kicker">Paso {step + 1} de {steps.length}</p>
          <button className={`btn btn-ghost btn-sm ${large ? 'on' : ''}`} onClick={toggleFont}><Type size={15} /> Letra grande</button>
        </div>
        {current.id === 'opening' && (
          <>
            <h2 className="reader-title">{opening.title}</h2>
            <p className="reader-note">Todos se persignan:</p>
            <p>{opening.cross}</p>
            <p className="reader-note">Acto de contrición:</p>
            <p>{opening.contrition}</p>
          </>
        )}
        {current.id === 'day' && <><h2 className="reader-title">{consideration.title}</h2><Paragraphs text={consideration.text} /></>}
        {prayer && (
          <>
            <h2 className="reader-title">{prayer.title}</h2>
            <Paragraphs text={prayer.text} />
            <p className="reader-note">{prayer.note}</p>
            {prayer.extras.map((key) => (
              <details key={key} className="basic-prayer">
                <summary>¿No te sabes el {basicPrayers[key].title}? Toca para verlo</summary>
                <p>{basicPrayers[key].text}</p>
              </details>
            ))}
          </>
        )}
        {current.id === 'gozos' && (
          <>
            <h2 className="reader-title">Gozos</h2>
            {gozos.map((verse, index) => (
              <div className="gozo" key={index}>
                <p>{verse}</p>
                {index < gozos.length - 1 && <p className="gozo-chorus">Ven, ven, ven a nuestras almas.<br />Ven, no tardes tanto.</p>}
              </div>
            ))}
          </>
        )}
        {current.id === 'songs' && (
          <>
            <h2 className="reader-title">Villancicos</h2>
            <p>Para cerrar, a cantar en familia. Toca uno y suena en el reproductor flotante.</p>
            <div className="reader-songs">
              {songs.map((song) => {
                const playing = player.open && player.track.youtubeId === song.youtubeId
                return (
                  <button key={song.youtubeId} className={`btn ${playing ? 'btn-gold' : 'btn-ghost'} btn-sm`} onClick={() => (playing ? christmasMusic.stop(false) : christmasMusic.play(song))}>
                    {playing ? <Pause size={14} /> : <Play size={14} />} {song.title}
                  </button>
                )
              })}
            </div>
          </>
        )}
        <div className="reader-nav">
          <button className="btn btn-ghost" disabled={step === 0} onClick={() => go(step - 1)}><ChevronLeft size={17} /> Anterior</button>
          {step < steps.length - 1 ? (
            <button className="btn btn-gold" onClick={() => go(step + 1)}>{steps[step + 1]!.label} <ChevronRight size={17} /></button>
          ) : (
            <span className="reader-end">✦ Fin de la novena de hoy ✦</span>
          )}
        </div>
      </article>
    </div>
  )
}
