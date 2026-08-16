function letraColumna(columna) {
  return String.fromCharCode(64 + columna); // 1 -> A, 2 -> B, 3 -> C, 4 -> D
}

function IconoAuto() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M4 16.5 5.4 12a2 2 0 0 1 1.9-1.4h9.4A2 2 0 0 1 18.6 12l1.4 4.5"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
      />
      <rect x="3" y="16" width="18" height="3.4" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="7.5" cy="19.6" r="1.1" fill="currentColor" />
      <circle cx="16.5" cy="19.6" r="1.1" fill="currentColor" />
    </svg>
  );
}

export default function EspacioCard({ espacio, seleccionado, coincideFiltro = true, onSeleccionar }) {
  const estado = espacio?.estado || 'desconocido';
  const codigo = `${letraColumna(espacio.columna)}${String(espacio.numero).padStart(2, '0')}`;

  const clases = [
    'espacio-card',
    `estado-${estado}`,
    seleccionado ? 'seleccionado' : '',
    !coincideFiltro ? 'atenuado' : '',
  ].filter(Boolean).join(' ');

  return (
    <button
      type="button"
      className={clases}
      onClick={() => onSeleccionar?.(espacio.id)}
      title={`${espacio.id} · ${estado} · ${espacio.distanciaDetectada?.toFixed(1)} cm`}
    >
      <span className="espacio-card__icono"><IconoAuto /></span>
      <span className="espacio-card__codigo">{codigo}</span>
      <span className="espacio-card__distancia">{espacio.distanciaDetectada?.toFixed(0)}cm</span>
    </button>
  );
}
