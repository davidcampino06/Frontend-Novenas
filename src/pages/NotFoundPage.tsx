import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">PÁGINA NO ENCONTRADA</p>
          <h1>Esta página no existe</h1>
          <p className="heading-copy">Puede que el enlace esté mal escrito.</p>
        </div>
      </div>
      <Link className="primary-button" to="/">Volver al inicio</Link>
    </div>
  )
}
