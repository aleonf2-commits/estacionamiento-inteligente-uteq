const ESTADOS = ['todos', 'libre', 'ocupado'];
const COLUMNAS = ['todas', 1, 2, 3, 4];

export default function FiltrosEspacios({ filtroColumna, filtroEstado, onCambiarColumna, onCambiarEstado }) {
  return (
    <section className="filtros" aria-label="Filtros de espacios">
      <div className="filtros__grupo">
        <span className="filtros__etiqueta">Columna</span>
        <div className="filtros__botones">
          {COLUMNAS.map((col) => (
            <button
              key={col}
              type="button"
              className={`filtro-btn ${filtroColumna === col ? 'activo' : ''}`}
              onClick={() => onCambiarColumna(col)}
            >
              {col === 'todas' ? 'Todas' : col}
            </button>
          ))}
        </div>
      </div>

      <div className="filtros__grupo">
        <span className="filtros__etiqueta">Estado</span>
        <div className="filtros__botones">
          {ESTADOS.map((estado) => (
            <button
              key={estado}
              type="button"
              className={`filtro-btn ${filtroEstado === estado ? 'activo' : ''}`}
              onClick={() => onCambiarEstado(estado)}
            >
              {estado}
            </button>
          ))}
        </div>
      </div>

      <div className="leyenda" aria-label="Leyenda de colores">
        <span className="leyenda__item"><i className="leyenda__punto estado-libre" /> Libre</span>
        <span className="leyenda__item"><i className="leyenda__punto estado-ocupado" /> Ocupado</span>
        <span className="leyenda__item"><i className="leyenda__punto estado-desconocido" /> Sin información</span>
      </div>
    </section>
  );
}
