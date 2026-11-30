# Novena Familiar · Frontend

Aplicación web para vivir la novena de aguinaldos en familia: calendario de los nueve encuentros, lectura de la novena día por día, villancicos, confirmación de asistencia, cuota de la cena de Nochebuena y ahorro de bingos.

**Stack:** React 19 · TypeScript · Vite · React Router · Lucide Icons · Fuentes Anton, Plus Jakarta Sans y Fraunces

Backend: [Backend-Novenas](https://github.com/davidcampino06/Backend-Novenas)

## Funcionalidades

- **Login animado:** cielo nocturno con luna, aurora y Santa en su trineo con renos galopando (SVG + CSS).
- **Música navideña** al entrar: reproductor flotante, arrastrable y minimizable, con videos oficiales de YouTube. En Villancicos cada canción suena en el mismo reproductor.
- **Avatares estilo juego** (diseño propio): personaje, color, ojos, boca, accesorio navideño y fondo.
- **Medallas** por noches de novena asistidas.
- **App instalable (PWA)** y **notificaciones push** con recordatorio diario.
- **Cómo llegar** con Google Maps para cada encuentro.
- **Recordatorios personales** por WhatsApp o SMS a cada familiar.
- **Recordatorios por WhatsApp** con los datos del encuentro y cuántos confirmaron.
- Los administradores pueden **eliminar integrantes** y **definir la meta del bingo**.
- **Nieve cayendo** en toda la app (se desactiva si el dispositivo pide reducir movimiento).
- **Secciones independientes**, cada una con su emblema: Inicio, Días de novena, Novena, Cuota familiar, Bingo, Villancicos y Familia.
- **Días de novena:** los 9 encuentros; en cada día se confirma la asistencia y los administradores editan lugar, hora y responsable.
- **Novena paso a paso:** oración inicial, consideración del día, oraciones, gozos y modo de letra grande.
- Fechas siempre en hora de Colombia y diseño adaptado a celular.

## Estructura

```
src/
├── api/          # Cliente HTTP, endpoints y tipos
├── context/      # Sesión (AuthContext) y datos compartidos (NovenaDataContext)
├── layouts/      # Barra lateral y encabezado
├── pages/        # Una página por ruta
├── audio/        # Estado del reproductor de música
├── components/   # effects/ (nieve, escena de Santa, casita) y ui/ (emblemas, encabezados)
├── data/         # Textos de la novena y lista de villancicos
├── utils/        # Fechas, formato de dinero, nombres
└── styles/
```

## Rutas

| Ruta | Página |
|---|---|
| `/login`, `/registro` | Acceso |
| `/` | Inicio |
| `/calendario` | Días de novena |
| `/novena` | Lectura de la novena |
| `/cuota` | Cuota familiar |
| `/bingo` | Bingo |
| `/villancicos` | Villancicos |
| `/familia` | Familia |

## Correr en local

Requisitos: Node.js 20.19 o superior y el backend corriendo.

```bash
npm install
cp .env.example .env      # en Windows: copy .env.example .env
npm run dev               # http://localhost:5173
```

`VITE_API_URL` indica dónde está la API (por defecto `http://localhost:3001/api`).

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Revisa tipos y genera `dist/` |
| `npm run preview` | Sirve el build localmente |
| `npm run lint` | Linter (oxlint) |

## Publicar en Vercel

1. *Add New → Project* e importa este repositorio (Vercel detecta Vite).
2. Variable de entorno: `VITE_API_URL=https://<tu-backend>.onrender.com/api`.
3. Deploy. El archivo `vercel.json` hace que las rutas como `/familia` funcionen al recargar.
4. Copia la URL de Vercel en la variable `FRONTEND_URL` del backend.

## Autor

David Esteban Campiño Igua · [@davidcampino06](https://github.com/davidcampino06)
