import { useParams, Link } from 'react-router-dom';
import useHistorialEspacio from '../hooks/useHistorialEspacio';
import HistorialEspacio from '../components/HistorialEspacio';
import MapaEstacionamiento from '../components/MapaEstacionamiento';

function formatearFecha(fechaHora) {
  if (!fechaHora) return '—';
  return new Date(fechaHora).toLocaleString('es-EC');
}

export default function DetalleEspacio() {
  const { id } = useParams();
  const { espacio, historial, cargando } = useHistorialEspacio(id);

  if (cargando) {
    return <p className="estado-vacio">Cargando espacio…</p>;
  }

  if (!espacio) {
    return (
      <main className="pagina-detalle">
        <p className="estado-vacio">No se encontró el espacio "{id}".</p>
        <Link to="/estacionamiento" className="volver-link">← Volver al estacionamiento</Link>
      </main>
    );
  }

  return (
    <main className="pagina-detalle">
      <Link to="/estacionamiento" className="volver-link">← Volver al estacionamiento</Link>

      <header className={`detalle-encabezado estado-${espacio.estado}`}>
        <div>
          <span className="detalle-encabezado__id">{espacio.id}</span>
          <h1>Columna {espacio.columna} · Espacio {espacio.numero}</h1>
        </div>
        <span className={`etiqueta-estado etiqueta-estado--grande estado-${espacio.estado}`}>{espacio.estado}</span>
      </header>

      <section className="detalle-datos">
        <div className="detalle-datos__item">
          <span className="detalle-datos__etiqueta">Distancia detectada</span>
          <span className="detalle-datos__valor">{espacio.distanciaDetectada?.toFixed(1)} cm</span>
        </div>
        <div className="detalle-datos__item">
          <span className="detalle-datos__etiqueta">Última actualización</span>
          <span className="detalle-datos__valor">{formatearFecha(espacio.fechaHora)}</span>
        </div>
        <div className="detalle-datos__item">
          <span className="detalle-datos__etiqueta">Ubicación</span>
          <span className="detalle-datos__valor">
            {espacio.ubicacion?.latitud.toFixed(6)}, {espacio.ubicacion?.longitud.toFixed(6)}
          </span>
        </div>
        <div className="detalle-datos__item detalle-datos__item--ancho">
          <span className="detalle-datos__etiqueta">Bounding box</span>
          <span className="detalle-datos__valor detalle-datos__valor--mono">
            N {espacio.ubicacion?.boundingBox.norte.toFixed(6)} · S {espacio.ubicacion?.boundingBox.sur.toFixed(6)} ·
            {' '}O {espacio.ubicacion?.boundingBox.oeste.toFixed(6)} · E {espacio.ubicacion?.boundingBox.este.toFixed(6)}
          </span>
        </div>
      </section>

      <section className="seccion-mapa">
        <h2>Ubicación en el mapa</h2>
        <MapaEstacionamiento espacioSeleccionado={espacio} />
      </section>

      <section>
        <h2>Historial de cambios</h2>
        <HistorialEspacio historial={historial} />
      </section>
    </main>
  );
}
