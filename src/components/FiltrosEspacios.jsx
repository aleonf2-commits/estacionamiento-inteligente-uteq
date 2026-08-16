const ESTADOS = [
  { valor: 'todos', etiqueta: 'Todos' },
  { valor: 'libre', etiqueta: 'Libres' },
  { valor: 'ocupado', etiqueta: 'Ocupados' },
];

const COLUMNAS = [
  { valor: 'todas', etiqueta: 'Todas' },
  { valor: 1, etiqueta: 'A' },
  { valor: 2, etiqueta: 'B' },
  { valor: 3, etiqueta: 'C' },
  { valor: 4, etiqueta: 'D' },
];

export default function FiltrosEspacios({ filtroColumna, filtroEstado, onCambiarColumna, onCambiarEstado }) {
  return (
    <div className="filtros" aria-label="Filtros de espacios">
      <div className="filtros__fila">
        {ESTADOS.map((estado) => (
          <button
            key={estado.valor}
            type="button"
            className={`filtro-btn ${filtroEstado === estado.valor ? 'activo' : ''}`}
            onClick={() => onCambiarEstado(estado.valor)}
          >
            {estado.etiqueta}
          </button>
        ))}
      </div>

      <div className="filtros__fila">
        {COLUMNAS.map((col) => (
          <button
            key={col.valor}
            type="button"
            className={`filtro-btn ${filtroColumna === col.valor ? 'activo' : ''}`}
            onClick={() => onCambiarColumna(col.valor)}
          >
            {col.etiqueta}
          </button>
        ))}
      </div>
    </div>
  );
}
