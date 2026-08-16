import { Routes, Route, Link, NavLink } from 'react-router-dom';
import Inicio from './pages/Inicio';
import Estacionamiento from './pages/Estacionamiento';
import DetalleEspacio from './pages/DetalleEspacio';

export default function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <Link to="/" className="app-header__marca">
          <span className="app-header__marca-icono" aria-hidden="true" />
          Parqueadero UTEQ
        </Link>
        <nav className="app-header__nav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'activo' : '')}>Inicio</NavLink>
          <NavLink to="/estacionamiento" className={({ isActive }) => (isActive ? 'activo' : '')}>Estacionamiento</NavLink>
        </nav>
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
