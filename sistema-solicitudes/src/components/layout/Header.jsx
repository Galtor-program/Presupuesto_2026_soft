import { NavLink } from 'react-router-dom'
import { FileText, ClipboardCheck } from 'lucide-react'
import { APP_ROUTES } from '../../constants/routes'

function Header() {
  return (
    <header className="app-header">
      <div className="app-header__content">
        <div className="app-brand">
          <div className="app-brand__badge">SG</div>
          <div>
            <h1 className="app-brand__title">Sistema de Solicitudes</h1>
            <p className="app-brand__subtitle">
              Flujo de aprobación y generación documental
            </p>
          </div>
        </div>

        <nav className="app-nav">
          <NavLink
            to={APP_ROUTES.EMITTER}
            className={({ isActive }) =>
              `app-nav__link ${isActive ? 'is-active' : ''}`
            }
          >
            <FileText size={18} />
            <span>Emisor</span>
          </NavLink>

          <NavLink
            to={APP_ROUTES.APPROVER}
            className={({ isActive }) =>
              `app-nav__link ${isActive ? 'is-active' : ''}`
            }
          >
            <ClipboardCheck size={18} />
            <span>Visador</span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Header