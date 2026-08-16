import { Routes, Route, Link, NavLink } from 'react-router-dom';
import Inicio from './pages/Inicio';
import Estacionamiento from './pages/Estacionamiento';
import DetalleEspacio from './pages/DetalleEspacio';

export default function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <Link to="/" className="app-header__marca">
          <span className="app-header__marca-icono" aria-hidden="true">U</span>
          <span className="app-header__marca-texto">
            <span className="app-header__marca-titulo">UTEQ Smart Parking</span>
            <span className="app-header__marca-subtitulo">Monitoreo telemático del parqueadero</span>
          </span>
        </Link>

        <div className="app-header__derecha">
          <nav className="app-header__nav">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'activo' : '')}>Resumen</NavLink>
            <NavLink to="/estacionamiento" className={({ isActive }) => (isActive ? 'activo' : '')}>Parqueadero</NavLink>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              title="Repositorio del proyecto"
            >
              Geometría
            </a>
          </nav>
          <span className="estado-rtdb">
            <span className="estado-rtdb__punto" aria-hidden="true" />
            RTDB en vivo
          </span>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/estacionamiento" element={<Estacionamiento />} />
        <Route path="/espacios/:id" element={<DetalleEspacio />} />
      </Routes>

      <footer className="app-footer">
        Universidad Técnica Estatal de Quevedo · Aplicaciones Telemáticas Basadas en Web
      </footer>
    </div>
  );
}
