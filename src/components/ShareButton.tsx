import { useState } from 'react'
import { Check, Share2 } from 'lucide-react'

export default function ShareButton() {
  const [copied, setCopied] = useState(false)

  async function share() {
    // Se comparte la página de registro de la app publicada, no la página actual.
    const url = `${window.location.origin}/registro`
    const text = 'Únete a nuestra Novena Familiar'
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Novena Familiar', text, url })
        return
      }
      await navigator.clipboard.writeText(`${text}: ${url}`)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // El usuario cerró el menú de compartir: no es un error.
    }
  }

  return (
    <button className="primary-button share-registration-button" onClick={share}>
      {copied ? <><Check size={16} /> Enlace copiado</> : <><Share2 size={16} /> Compartir registro</>}
    </button>
  )
}
