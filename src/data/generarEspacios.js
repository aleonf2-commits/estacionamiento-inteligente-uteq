// Generación y simulación de los 80 espacios del estacionamiento inteligente UTEQ.
// Cuadrícula: 4 columnas x 20 espacios, calculada a partir del bounding box real del terreno.

export const NOMBRE_PARQUEADERO = 'Parqueadero Inteligente UTEQ';
export const COLUMNAS = 4;
export const ESPACIOS_POR_COLUMNA = 20;
export const TOTAL_ESPACIOS = COLUMNAS * ESPACIOS_POR_COLUMNA;

export const BOUNDING_BOX = {
  norte: -1.0122617572453996,
  sur: -1.012570971500396,
  oeste: -79.4682998912032,
  este: -79.46746240847104,
};

const ANCHO_COLUMNA_M = 6.58;
const LARGO_ESPACIO_M = 4.57;
const UMBRAL_OCUPADO_CM = 50;

function idEspacio(columna, numero) {
  return `ESP-C0${columna}-${String(numero).padStart(2, '0')}`;
}

function calcularEstado(distanciaCm) {
  return distanciaCm <= UMBRAL_OCUPADO_CM ? 'ocupado' : 'libre';
}

function distanciaAleatoria() {
  // Rango amplio para simular tanto espacios libres como ocupados.
  return Math.round((Math.random() * 280 + 15) * 10) / 10;
}

function boundingBoxCelda(columna, numero) {
  const latRango = BOUNDING_BOX.norte - BOUNDING_BOX.sur;
  const lonRango = BOUNDING_BOX.este - BOUNDING_BOX.oeste;
  const pasoLat = latRango / ESPACIOS_POR_COLUMNA;
  const pasoLon = lonRango / COLUMNAS;

  const norteCelda = BOUNDING_BOX.norte - (numero - 1) * pasoLat;
  const surCelda = BOUNDING_BOX.norte - numero * pasoLat;
  const oesteCelda = BOUNDING_BOX.oeste + (columna - 1) * pasoLon;
  const esteCelda = BOUNDING_BOX.oeste + columna * pasoLon;

  return { norte: norteCelda, sur: surCelda, oeste: oesteCelda, este: esteCelda };
}

/** Construye el objeto (mapa por id) con los 80 espacios iniciales. */
export function generarEspacios() {
  const espacios = {};

  for (let columna = 1; columna <= COLUMNAS; columna += 1) {
    for (let numero = 1; numero <= ESPACIOS_POR_COLUMNA; numero += 1) {
      const bb = boundingBoxCelda(columna, numero);
      const distanciaDetectada = distanciaAleatoria();
      const id = idEspacio(columna, numero);

      espacios[id] = {
        id,
        columna,
        numero,
        distanciaDetectada,
        estado: calcularEstado(distanciaDetectada),
        fechaHora: Date.now(),
        ubicacion: {
          nombre: NOMBRE_PARQUEADERO,
          latitud: (bb.norte + bb.sur) / 2,
          longitud: (bb.oeste + bb.este) / 2,
          boundingBox: bb,
        },
      };
    }
  }

  return espacios;
}

/**
 * Simula una nueva lectura para un subconjunto aleatorio de espacios.
 * Devuelve { espaciosActualizados, registrosHistorial } listos para escribir en la RTDB.
 */
export function simularActualizacion(espaciosActuales, porcentaje = 0.18) {
  const ids = Object.keys(espaciosActuales);
  const cantidad = Math.max(1, Math.round(ids.length * porcentaje));
  const idsAActualizar = [...ids].sort(() => Math.random() - 0.5).slice(0, cantidad);

  const espaciosActualizados = {};
  const registrosHistorial = {};

  idsAActualizar.forEach((id) => {
    const distanciaDetectada = distanciaAleatoria();
    const fechaHora = Date.now();
    const estado = calcularEstado(distanciaDetectada);

    espaciosActualizados[id] = { distanciaDetectada, estado, fechaHora };
    registrosHistorial[id] = { distanciaDetectada, estado, fechaHora };
  });

  return { espaciosActualizados, registrosHistorial };
}

export const REGLAS = {
  umbralOcupadoCm: UMBRAL_OCUPADO_CM,
  anchoColumnaM: ANCHO_COLUMNA_M,
  largoEspacioM: LARGO_ESPACIO_M,
};
