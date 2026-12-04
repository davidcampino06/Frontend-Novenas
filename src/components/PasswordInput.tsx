import { useState, type InputHTMLAttributes } from 'react'
import { Eye, EyeOff, LockKeyhole } from 'lucide-react'

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>

/** Campo de contraseña con botón para ver lo que se escribió. */
export default function PasswordInput(props: Props) {
  const [visible, setVisible] = useState(false)
  return (
    <div className="input">
      <LockKeyhole size={17} />
      <input {...props} type={visible ? 'text' : 'password'} autoCapitalize="none" autoCorrect="off" spellCheck={false} />
      <button type="button" className="input-eye" onClick={() => setVisible((value) => !value)} aria-label={visible ? 'Ocultar contraseña' : 'Ver contraseña'} title={visible ? 'Ocultar contraseña' : 'Ver contraseña'}>
        {visible ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  )
}
