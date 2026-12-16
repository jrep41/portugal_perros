# Portugal con Perros

Guía de viaje interactiva para viajar con perro por el norte de Portugal, con base en Perre (Viana do Castelo). Incluye previsión climática, recomendaciones de exposición, checklist de maleta, mapa costero interactivo, itinerario de 9 días y catálogo de playas dog-friendly a menos de 45 minutos.

- Sitio publicado: <https://jrep41.netlify.app>
- Repositorio: <https://github.com/jrep41/portugal_perros>

## Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 4 (`@tailwindcss/vite`)
- `lucide-react` y `motion` para iconos y animaciones

La aplicación es estática y no realiza llamadas a APIs externas en tiempo de ejecución (solo carga Google Fonts desde CSS).

## Requisitos

- Node.js 24 (versión usada en Netlify)
- npm

## Desarrollo local

```bash
npm install
npm run dev
```

El servidor de desarrollo se expone en `http://localhost:3000` (con `--host=0.0.0.0`).

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo en el puerto 3000 |
| `npm run build` | Genera el build de producción en `dist/` |
| `npm run preview` | Sirve el build de producción en local |
| `npm run lint` | Comprueba tipos con `tsc --noEmit` |
| `npm run clean` | Elimina `dist/` y `server.js` |

## Deploy en Netlify

El proyecto está conectado a Netlify mediante Git:

- Rama de producción: `main`
- Build command: `npm run build`
- Publish directory: `dist`
- Node.js: `24`
- Auto publishing activado: cada push a `main` publica en producción

El archivo `netlify.toml` replica esa configuración para que los builds puedan reproducirse fuera del panel y versionarse en el repositorio.

## Estructura

```text
.
├── src/
│   ├── components/
│   │   ├── BeachDirectory.tsx        # Catálogo y filtros de playas
│   │   ├── InteractiveCoastalMap.tsx # Mapa costero interactivo
│   │   ├── ItineraryPlanner.tsx      # Itinerario de 9 días
│   │   ├── PetChecklist.tsx          # Checklist de viaje
│   │   └── WeatherWidget.tsx         # Clima y confort térmico
│   ├── App.tsx
│   ├── data.ts                       # Datos de playas, clima e itinerario
│   ├── index.css                     # Tailwind, fuentes y animaciones
│   ├── main.tsx
│   └── types.ts
├── index.html
├── vite.config.ts
├── tsconfig.json
├── netlify.toml
└── package.json
```

## Variables de entorno

No se requiere ninguna variable de entorno para el build ni para ejecutar la aplicación. `.env.example` es una plantilla heredada de AI Studio y no se utiliza en el código actual.
