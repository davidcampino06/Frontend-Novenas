import { useState } from 'react'
import { ChevronRight, Music2, Sparkles } from 'lucide-react'
import PageTitle from '../components/PageTitle'
import { useNovenaData } from '../context/NovenaDataContext'
import { commonPrayers, considerations, gozos, type NovenaSection } from '../data/novenaContent'

const sections: { id: NovenaSection; label: string }[] = [
  { id: 'initial', label: 'Oración inicial' },
  { id: 'day', label: 'Consideración del día' },
  { id: 'mary', label: 'Oración a María' },
  { id: 'jose', label: 'Oración a San José' },
  { id: 'gozos', label: 'Gozos' },
  { id: 'child', label: 'Oración al Niño Jesús' },
]

const FONT_KEY = 'novena-font-large'

function readFontPreference() {
  try {
    return localStorage.getItem(FONT_KEY) === '1'
  } catch {
    return false
  }
}

function TextParagraphs({ text }: { text: string }) {
  return <>{text.split('\n\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}</>
}

export default function NovenaPage() {
  const { today } = useNovenaData()
  const [selectedDay, setSelectedDay] = useState(today)
  const [selectedSection, setSelectedSection] = useState<NovenaSection>('initial')
  const [fontLarge, setFontLarge] = useState(readFontPreference)

  function toggleFont() {
    const next = !fontLarge
    setFontLarge(next)
    try {
      localStorage.setItem(FONT_KEY, next ? '1' : '0')
    } catch {
      // Sin almacenamiento disponible: la preferencia dura solo esta visita.
    }
  }

  const consideration = considerations.find((item) => item.day === selectedDay) ?? considerations[0]!
  const prayer = selectedSection === 'initial' || selectedSection === 'mary' || selectedSection === 'jose' || selectedSection === 'child' ? commonPrayers[selectedSection] : null
  const sectionIndex = sections.findIndex((item) => item.id === selectedSection)
  const nextSection = sections[sectionIndex + 1]

  return (
    <div className={`page reading-page ${fontLarge ? 'font-large' : ''}`}>
      <PageTitle
        eyebrow={`LECTURA · DÍA ${selectedDay}`}
        title="Novena familiar"
        copy="Lee juntos el contenido tradicional de cada día, en orden."
        action={<button className={`outline-button ${fontLarge ? 'selected' : ''}`} onClick={toggleFont}><Sparkles size={16} /> Texto grande</button>}
      />
      <div className="novena-day-picker">
        <span className="eyebrow">SELECCIONA EL DÍA</span>
        <div>
          {considerations.map((item) => (
            <button key={item.day} className={selectedDay === item.day ? 'selected' : ''} onClick={() => setSelectedDay(item.day)}>{item.day}</button>
          ))}
        </div>
      </div>
      <div className="reading-layout">
        <aside className="reading-nav">
          <p className="eyebrow">CONTENIDO</p>
          {sections.map((item) => (
            <button className={selectedSection === item.id ? 'selected' : ''} key={item.id} onClick={() => setSelectedSection(item.id)}>{item.label}<ChevronRight size={14} /></button>
          ))}
        </aside>
        <article className="reading-copy">
          {selectedSection === 'day' && <><span className="reading-kicker">DÍA {selectedDay}</span><h2>{consideration.title}</h2><TextParagraphs text={consideration.text} /></>}
          {prayer && <><span className="reading-kicker">ORACIÓN</span><h2>{prayer.title}</h2><TextParagraphs text={prayer.text} />{'note' in prayer && prayer.note && <p className="reading-note">{prayer.note}</p>}</>}
          {selectedSection === 'gozos' && (
            <>
              <span className="reading-kicker">ASPIRACIONES PARA LA LLEGADA DEL NIÑO DIOS</span>
              <h2>Gozos</h2>
              <div className="gozos-box">
                <div className="gozos-title"><Music2 size={18} /><strong>Dulce Jesús mío</strong><span>Todos los días</span></div>
                {gozos.map((verse, index) => (
                  <div className="gozo-verse" key={index}>
                    <p>{verse}</p>
                    {index < gozos.length - 1 && <span className="gozo-response">Ven, ven, ven a nuestras almas. Ven no tardes tanto.</span>}
                  </div>
                ))}
              </div>
            </>
          )}
          {nextSection && (
            <button className="text-button reading-next" onClick={() => { setSelectedSection(nextSection.id); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
              Siguiente: {nextSection.label} <ChevronRight size={15} />
            </button>
          )}
        </article>
      </div>
    </div>
  )
}
