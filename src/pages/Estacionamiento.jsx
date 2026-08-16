import { useState, useMemo, useCallback } from 'react';
import useEspacios from '../hooks/useEspacios';
import ResumenEstacionamiento from '../components/ResumenEstacionamiento';
import FiltrosEspacios from '../components/FiltrosEspacios';
import CuadriculaEstacionamiento from '../components/CuadriculaEstacionamiento';
import PanelSensor from '../components/PanelSensor';
import MapaEstacionamiento from '../components/MapaEstacionamiento';

function descargarJSON(espacios) {
  const porId = {};
  espacios.forEach((e) => { porId[e.id] = e; });
  const blob = new Blob([JSON.stringify({ espacios: porId }, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement('a');
  enlace.href = url;
  enlace.download = 'espacios-utep-rtdb.json';
  enlace.click();
  URL.revokeObjectURL(url);
}

export default function Estacionamiento() {
  const { espacios, cargando, resumen } = useEspacios();
  const [filtroColumna, setFiltroColumna] = useState('todas');
  const [filtroEstado, setFiltroEstado] = useState('todos');
  const [seleccionadoId, setSeleccionadoId] = useState(null);

  const seleccionarEspacio = useCallback((id) => setSeleccionadoId(id), []);

  const hayEspacios = espacios.length > 0;

  return (
    <main className="pagina-estacionamiento">
      <header className="pagina-estacionamiento__encabezado tarjeta">
        <div className="pagina-estacionamiento__encabezado-texto">
          <span className="eyebrow">Campus UTEQ · Quevedo</span>
          <h1>Parqueadero inteligente</h1>
          <p>
            Simulación de 80 sensores ultrasónicos organizados en cuatro columnas. Cada cuadro representa
            una plaza y se actualiza como si recibiera eventos desde Firebase Realtime Database.
          </p>
        </div>
        <button type="button" className="boton-primario" onClick={() => descargarJSON(espacios)} disabled={!hayEspacios}>
          Descargar JSON para RTDB
        </button>
      </header>

      <ResumenEstacionamiento resumen={resumen} />

      <div className="estacionamiento-layout">
        <section className="panel">
          <div className="panel__encabezado">
            <span className="eyebrow">Vista operativa</span>
            <div className="leyenda" aria-label="Leyenda de colores">
              <span className="leyenda__item"><i className="leyenda__punto estado-libre" /> Libre</span>
              <span className="leyenda__item"><i className="leyenda__punto estado-ocupado" /> Ocupado</span>
              <span className="leyenda__item"><i className="leyenda__punto estado-seleccionado" /> Seleccionado</span>
            </div>
          </div>
          <h2 className="panel__titulo">Disponibilidad por espacio</h2>

          <FiltrosEspacios
            filtroColumna={filtroColumna}
            filtroEstado={filtroEstado}
            onCambiarColumna={setFiltroColumna}
            onCambiarEstado={setFiltroEstado}
          />

          {cargando ? (
            <p className="estado-vacio">Cargando espacios…</p>
          ) : (
            <CuadriculaEstacionamiento
              espacios={espacios}
              filtroColumna={filtroColumna}
              filtroEstado={filtroEstado}
              seleccionadoId={seleccionadoId}
              onSeleccionar={seleccionarEspacio}
            />
          )}
        </section>

        <PanelSensor seleccionadoId={seleccionadoId} />
      </div>

      <section className="seccion-mapa">
        <h2>Ubicación del parqueadero</h2>
        <MapaEstacionamiento
          espacioSeleccionado={espacios.find((e) => e.id === seleccionadoId) || null}
        />
      </section>
    </main>
  );
}
