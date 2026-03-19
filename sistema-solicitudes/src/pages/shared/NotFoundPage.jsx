import { Link } from 'react-router-dom'
import { APP_ROUTES } from '../../constants/routes'

function NotFoundPage() {
  return (
    <section className="page">
      <div className="page-card">
        <div className="page-card__body">
          <p className="page-eyebrow">404</p>
          <h2 className="page-title">Página no encontrada</h2>
          <p className="page-text">
            La ruta que intentaste abrir no existe.
          </p>

          <Link className="primary-link" to={APP_ROUTES.EMITTER}>
            Ir al módulo emisor
          </Link>
        </div>
      </div>
    </section>
  )
}

export default NotFoundPage