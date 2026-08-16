import { useState } from 'react';
import { Link } from 'react-router-dom';
import useHistorialEspacio from '../hooks/useHistorialEspacio';
import { actualizarEspacio, agregarHistorial } from '../services/firebase';
import { REGLAS } from '../data/generarEspacios';

const LETRAS = { 1: 'A', 2: 'B', 3: 'C', 4: 'D' };
const ESCALA_MEDIDOR_CM = 220;

function formatearFecha(fechaHora) {
  if (!fechaHora) return '—';
  return new Date(fechaHora).toLocaleString('es-EC', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function distanciaAleatoria() {
  return Math.round((Math.random() * 280 + 15) * 10) / 10;
}

export default function PanelSensor({ seleccionadoId }) {
  const { espacio, historial } = useHistorialEspacio(seleccionadoId);
  const [mostrarBBox, setMostrarBBox] = useState(false);
  const [simulando, setSimulando] = useState(false);

  if (!seleccionadoId || !espacio) {
    return (
      <aside className="panel panel-sensor">
        <span className="eyebrow">Sensor seleccionado</span>
        <div className="panel-sensor__vacio">
          <div className="panel-sensor__vacio-icono" aria-hidden="true">🅿️</div>
          <p>Selecciona cualquier espacio de la cuadrícula para ver su estado, distancia y su historial de cambios.</p>
        </div>
      </aside>
    );
  }

  const estado = espacio.estado || 'desconocido';
  const codigo = `${LETRAS[espacio.columna]}${String(espacio.numero).padStart(2, '0')}`;
  const porcentajeMedidor = Math.min(100, ((espacio.distanciaDetectada || 0) / ESCALA_MEDIDOR_CM) * 100);
  const bbox = espacio.ubicacion?.boundingBox;

  async function manejarSimulacion() {
    setSimulando(true);
    const distanciaDetectada = distanciaAleatoria();
    const fechaHora = Date.now();
    const nuevoEstado = distanciaDetectada <= REGLAS.umbralOcupadoCm ? 'ocupado' : 'libre';
    const cambios = { distanciaDetectada, estado: nuevoEstado, fechaHora };
    try {
      await actualizarEspacio(espacio.id, cambios);
      await agregarHistorial(espacio.id, cambios);
    } finally {
      setSimulando(false);
    }
  }

  return (
    <aside className="panel panel-sensor">
      <span className="eyebrow">Sensor seleccionado</span>

      <div className="panel-sensor__id-fila">
        <h3 className="panel-sensor__id">{codigo}</h3>
        <span className={`etiqueta-estado etiqueta-estado--grande estado-${estado}`}>{estado}</span>
      </div>

      <div className="medidor">
        <div className="medidor__etiqueta">Distancia detectada</div>
        <div className="medidor__valor">{espacio.distanciaDetectada?.toFixed(0)} <span>cm</span></div>
        <div className="medidor__barra">
          <div
            className={`medidor__barra-relleno estado-${estado}`}
            style={{ width: `${porcentajeMedidor}%` }}
          />
        </div>
        <div className="medidor__umbral">Umbral de ocupado: {REGLAS.umbralOcupadoCm} cm</div>
      </div>

      <div className="datos-sensor">
        <div className="datos-sensor__item">
          <span className="datos-sensor__etiqueta">ID RTDB</span>
          <span className="datos-sensor__valor">{espacio.id}</span>
        </div>
        <div className="datos-sensor__item">
          <span className="datos-sensor__etiqueta">Columna / número</span>
          <span className="datos-sensor__valor">{LETRAS[espacio.columna]} / {espacio.numero}</span>
        </div>
        <div className="datos-sensor__item">
          <span className="datos-sensor__etiqueta">Centro geográfico</span>
          <span className="datos-sensor__valor">
            {espacio.ubicacion?.latitud.toFixed(6)}, {espacio.ubicacion?.longitud.toFixed(6)}
          </span>
        </div>
        <div className="datos-sensor__item">
          <span className="datos-sensor__etiqueta">Última actualización</span>
          <span className="datos-sensor__valor">{formatearFecha(espacio.fechaHora)}</span>
        </div>
      </div>

      <h4 className="panel-sensor__seccion-titulo">Historial reciente</h4>
      {historial.length === 0 ? (
        <p className="estado-vacio" style={{ padding: '12px 0' }}>Todavía no hay eventos registrados.</p>
      ) : (
        <ul className="historial-reciente">
          {historial.slice(0, 6).map((registro, i) => (
            <li key={`${registro.fechaHora}-${i}`} className="historial-reciente__fila">
              <span className="historial-reciente__izq">
                <span className={`historial-reciente__punto estado-${registro.estado}`} />
                <span>
                  <span className="historial-reciente__estado">{registro.estado}</span>
                  <br />
                  <span className="historial-reciente__fecha">{formatearFecha(registro.fechaHora)}</span>
                </span>
              </span>
              <span className="historial-reciente__distancia">{registro.distanciaDetectada.toFixed(0)} cm</span>
            </li>
          ))}
        </ul>
      )}

      <div className="panel-sensor__acciones">
        <button type="button" className="boton-primario" onClick={manejarSimulacion} disabled={simulando}>
          {simulando ? 'Actualizando…' : 'Simular cambio de estado'}
        </button>
        <Link to={`/espacios/${espacio.id}`} className="boton-secundario">Ver página de detalle completa</Link>
        <button type="button" className="boton-secundario" onClick={() => setMostrarBBox((v) => !v)}>
          {mostrarBBox ? 'Ocultar' : 'Ver'} bounding box del espacio
        </button>
        {mostrarBBox && bbox && (
          <div className="bbox-detalle">
            N {bbox.norte.toFixed(6)}<br />
            S {bbox.sur.toFixed(6)}<br />
            O {bbox.oeste.toFixed(6)}<br />
            E {bbox.este.toFixed(6)}
          </div>
        )}
      </div>
    </aside>
  );
}
