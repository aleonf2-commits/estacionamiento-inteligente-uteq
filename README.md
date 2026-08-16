# Parqueadero Inteligente UTEQ

Simulación de un estacionamiento inteligente con 80 espacios (4 columnas × 20 espacios) para la
Universidad Técnica Estatal de Quevedo. Cada espacio está asociado a un sensor de distancia
simulado que reporta su lectura en tiempo real a **Firebase Realtime Database**.

Proyecto para la asignatura **Aplicaciones Telemáticas Basadas en Web**.

## Stack

- React 19 + Vite
- React Router (rutas de página)
- Firebase Realtime Database (SDK de Firebase para JS)
- React-Leaflet + OpenStreetMap (mapa del parqueadero)

## Estructura del proyecto

```
src/
├── components/
│   ├── ResumenEstacionamiento.jsx   # tarjetas de estadísticas
│   ├── CuadriculaEstacionamiento.jsx# cuadrícula de 80 espacios
│   ├── EspacioCard.jsx              # tarjeta individual de un espacio
│   ├── FiltrosEspacios.jsx          # filtros por columna / estado + leyenda
│   ├── HistorialEspacio.jsx         # tabla + gráfico de historial
│   └── MapaEstacionamiento.jsx      # mapa Leaflet
├── hooks/
│   ├── useEspacios.jsx              # suscripción en tiempo real + simulación periódica
│   └── useHistorialEspacio.jsx      # espacio individual + su historial
├── pages/
│   ├── Inicio.jsx                   # /
│   ├── Estacionamiento.jsx          # /estacionamiento
│   └── DetalleEspacio.jsx           # /espacios/:id
├── data/
│   └── generarEspacios.js           # cálculo de la cuadrícula geográfica + simulación
├── services/
│   └── firebase.js                  # inicialización y helpers de la RTDB
└── App.jsx
```

## Cómo funciona la simulación

- Los 80 espacios se generan a partir del bounding box real del terreno (4 columnas × 20 filas),
  calculando la latitud/longitud central y el bounding box de cada celda.
- Cada 8 segundos se actualiza aleatoriamente ~18% de los sensores: se genera una nueva distancia
  detectada, se recalcula el estado (`distancia <= 50 cm → ocupado`, en caso contrario `libre`) y se
  agrega el registro al historial (`historial/{id}/{timestamp}`).
- Si el nodo `espacios` de la base de datos está vacío la primera vez que la app se conecta, se
  siembra automáticamente con los 80 espacios iniciales.

## Instalación y ejecución

1. **Clonar el repositorio e instalar dependencias**

   ```bash
   git clone <URL-del-repositorio>
   cd estacionamiento-inteligente-uteq
   npm install
   ```

2. **Crear un proyecto de Firebase**

   - Ir a [Firebase Console](https://console.firebase.google.com/) → crear un proyecto.
   - Habilitar **Realtime Database** (modo de prueba o con reglas propias).
   - En *Configuración del proyecto → Tus apps*, registrar una app web y copiar la configuración.

3. **Configurar variables de entorno**

   ```bash
   cp .env.example .env
   ```

   Completar `.env` con los valores de tu proyecto de Firebase (`apiKey`, `authDomain`,
   `databaseURL`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`).

4. **Ejecutar en desarrollo**

   ```bash
   npm run dev
   ```

   La app queda disponible en `http://localhost:5173`.

5. **Compilar para producción**

   ```bash
   npm run build
   ```

## Rutas

| Ruta                 | Página                                                        |
|-----------------------|----------------------------------------------------------------|
| `/`                    | Inicio — descripción del proyecto y acceso al estacionamiento |
| `/estacionamiento`     | Cuadrícula de 80 espacios, estadísticas, filtros y mapa        |
| `/espacios/:id`        | Detalle del espacio, ubicación y su historial de cambios       |

## Cálculo de la cuadrícula

Terreno delimitado por 4 puntos GPS reales del parqueadero de la UTEQ (~2405,74 m²), dividido en
una cuadrícula uniforme de 4 columnas y 20 filas:

- Ancho por columna: **6,58 m**
- Largo por espacio: **4,57 m**
- Superficie por celda: **30,08 m²**

Regla de estado del sensor:

```js
const estado = distanciaDetectada <= 50 ? 'ocupado' : 'libre';
```
aaaa