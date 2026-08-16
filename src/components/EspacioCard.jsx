import { Link } from 'react-router-dom';

function formatearHora(fechaHora) {
  if (!fechaHora) return '—';
  return new Date(fechaHora).toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

export default function EspacioCard({ espacio }) {
  const estado = espacio?.estado || 'desconocido';

  return (
    <Link to={`/espacios/${espacio.id}`} className={`espacio-card estado-${estado}`}>
      <span className="espacio-card__numero">{espacio.numero}</span>
      <span className="espacio-card__id">{espacio.id}</span>
      <span className="espacio-card__estado">{estado}</span>
      <span className="espacio-card__distancia">{espacio.distanciaDetectada?.toFixed(1)} cm</span>
      <span className="espacio-card__hora">{formatearHora(espacio.fechaHora)}</span>
    </Link>
  );
}
