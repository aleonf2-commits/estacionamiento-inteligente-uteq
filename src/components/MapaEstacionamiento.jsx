import { MapContainer, TileLayer, Rectangle, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';
import { BOUNDING_BOX, NOMBRE_PARQUEADERO } from '../data/generarEspacios';

// Vite no resuelve las rutas por defecto de los íconos de Leaflet; se reconfiguran explícitamente.
const iconoMarcador = L.icon({
  iconUrl,
  iconRetinaUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export default function MapaEstacionamiento({ espacioSeleccionado }) {
  const centro = [
    (BOUNDING_BOX.norte + BOUNDING_BOX.sur) / 2,
    (BOUNDING_BOX.oeste + BOUNDING_BOX.este) / 2,
  ];

  const bounds = [
    [BOUNDING_BOX.norte, BOUNDING_BOX.oeste],
    [BOUNDING_BOX.sur, BOUNDING_BOX.este],
  ];

  const posicionMarcador = espacioSeleccionado
    ? [espacioSeleccionado.ubicacion.latitud, espacioSeleccionado.ubicacion.longitud]
    : centro;

  return (
    <div className="mapa-contenedor" aria-label="Mapa del parqueadero">
      <MapContainer center={centro} zoom={19} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Rectangle bounds={bounds} pathOptions={{ color: '#f2b705', weight: 2, fillOpacity: 0.08 }} />
        <Marker position={posicionMarcador} icon={iconoMarcador}>
          <Popup>
            {espacioSeleccionado ? espacioSeleccionado.id : NOMBRE_PARQUEADERO}
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
