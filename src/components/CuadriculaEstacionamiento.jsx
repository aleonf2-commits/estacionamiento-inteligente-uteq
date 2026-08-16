import EspacioCard from './EspacioCard';

const LETRAS = { 1: 'A', 2: 'B', 3: 'C', 4: 'D' };

export default function CuadriculaEstacionamiento({
  espacios,
  filtroColumna,
  filtroEstado,
  seleccionadoId,
  onSeleccionar,
}) {
  const columnas = [1, 2, 3, 4];

  if (espacios.length === 0) {
    return <p className="estado-vacio">Sincronizando sensores…</p>;
  }

  return (
    <div className="grid-operativo" aria-label="Cuadrícula de 80 espacios">
      <div className="grid-operativo__entrada">Entrada</div>
      <div className="grid-operativo__columnas">
        {columnas.map((col) => (
          <div key={col} className="grid-operativo__columna">
            <h3 className="grid-operativo__titulo-columna">Columna {LETRAS[col]}</h3>
            <div className="grid-operativo__espacios">
              {espacios
                .filter((e) => e.columna === col)
                .map((espacio) => {
                  const coincideFiltro =
                    (filtroColumna === 'todas' || espacio.columna === filtroColumna) &&
                    (filtroEstado === 'todos' || espacio.estado === filtroEstado);

                  return (
                    <EspacioCard
                      key={espacio.id}
                      espacio={espacio}
                      seleccionado={espacio.id === seleccionadoId}
                      coincideFiltro={coincideFiltro}
                      onSeleccionar={onSeleccionar}
                    />
                  );
                })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
