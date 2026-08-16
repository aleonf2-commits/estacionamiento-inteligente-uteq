import { Link } from 'react-router-dom';
import { TOTAL_ESPACIOS, COLUMNAS, ESPACIOS_POR_COLUMNA } from '../data/generarEspacios';

export default function Inicio() {
  return (
    <main className="pagina-inicio">
      <section className="hero tarjeta">
        <div className="hero__texto">
          <span className="eyebrow">Campus UTEQ · Quevedo</span>
          <h1 className="hero__titulo">
            {TOTAL_ESPACIOS} espacios.<br />Un sensor por espacio.<br />Cero vueltas de más.
          </h1>
          <p className="hero__descripcion">
            Esta aplicación simula el funcionamiento de un estacionamiento inteligente ubicado en la UTEQ.
            Cada uno de los {TOTAL_ESPACIOS} espacios, distribuidos en {COLUMNAS} columnas de {ESPACIOS_POR_COLUMNA},
            está asociado a un sensor de distancia simulado que reporta su lectura en tiempo real a Firebase
            Realtime Database. La plataforma traduce esa lectura en un estado — libre u ocupado — y conserva
            un historial de cada cambio para su posterior consulta.
          </p>
          <Link to="/estacionamiento" className="hero__cta">Ver el estacionamiento en vivo</Link>
        </div>
      </section>

      <section className="inicio-detalle">
        <div className="inicio-detalle__item tarjeta">
          <h2>Cómo funciona</h2>
          <p>
            Un sensor ultrasónico simulado mide la distancia hasta el vehículo. Si la distancia detectada
            es menor o igual a 50 cm, el espacio se marca como ocupado; en caso contrario, se considera libre.
          </p>
        </div>
        <div className="inicio-detalle__item tarjeta">
          <h2>Datos en tiempo real</h2>
          <p>
            Las lecturas se sincronizan con Firebase Realtime Database. La cuadrícula, las tarjetas de
            estadísticas y el detalle de cada espacio se actualizan automáticamente sin recargar la página.
          </p>
        </div>
        <div className="inicio-detalle__item tarjeta">
          <h2>Historial y mapa</h2>
          <p>
            Cada cambio de estado queda registrado con fecha y hora. El detalle de cada espacio incluye su
            historial completo y su ubicación exacta sobre el mapa del parqueadero.
          </p>
        </div>
      </section>
    </main>
  );
}
