import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <div className="page">
      <div className="state-card">
        <p className="kicker">Error 404</p>
        <h1 className="display-md">Esta página no existe</h1>
        <p className="muted">Puede que el enlace esté mal escrito.</p>
        <Link className="btn btn-gold" to="/">Volver al inicio</Link>
      </div>
    </div>
  )
}
