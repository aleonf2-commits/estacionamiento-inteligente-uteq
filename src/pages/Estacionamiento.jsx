import { useState, useMemo } from 'react';
import useEspacios from '../hooks/useEspacios';
import ResumenEstacionamiento from '../components/ResumenEstacionamiento';
import FiltrosEspacios from '../components/FiltrosEspacios';
import CuadriculaEstacionamiento from '../components/CuadriculaEstacionamiento';
import MapaEstacionamiento from '../components/MapaEstacionamiento';

export default function Estacionamiento() {
  const { espacios, cargando, resumen } = useEspacios();
  const [filtroColumna, setFiltroColumna] = useState('todas');
  const [filtroEstado, setFiltroEstado] = useState('todos');

  const espaciosFiltrados = useMemo(() => {
    return espacios.filter((e) => {
      const pasaColumna = filtroColumna === 'todas' || e.columna === filtroColumna;
      const pasaEstado = filtroEstado === 'todos' || e.estado === filtroEstado;
      return pasaColumna && pasaEstado;
    });
  }, [espacios, filtroColumna, filtroEstado]);

  return (
    <main className="pagina-estacionamiento">
      <header className="pagina-estacionamiento__encabezado">
        <h1>Parqueadero UTEQ</h1>
        <p>Estado en tiempo real de los 80 espacios, actualizado desde Firebase Realtime Database.</p>
      </header>

      <ResumenEstacionamiento resumen={resumen} />

      <FiltrosEspacios
        filtroColumna={filtroColumna}
        filtroEstado={filtroEstado}
        onCambiarColumna={setFiltroColumna}
        onCambiarEstado={setFiltroEstado}
      />

      {cargando ? (
        <p className="estado-vacio">Cargando espacios…</p>
      ) : (
        <CuadriculaEstacionamiento espacios={espaciosFiltrados} />
      )}

      <section className="seccion-mapa">
        <h2>Ubicación del parqueadero</h2>
        <MapaEstacionamiento />
      </section>
    </main>
  );
}
