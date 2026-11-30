# Novena Familiar · Frontend

Aplicación web para vivir la novena de aguinaldos en familia: calendario de los nueve encuentros, lectura de la novena día por día, villancicos, confirmación de asistencia, cuota de la cena de Nochebuena y ahorro de bingos.

**Stack:** React 19 · TypeScript · Vite · React Router · Lucide Icons

Backend: [Backend-Novenas](https://github.com/davidcampino06/Backend-Novenas)

## Funcionalidades

- Registro e inicio de sesión con teléfono y contraseña; roles de administrador y participante.
- **Resumen:** cuenta regresiva hasta el 16 de diciembre; durante la novena, el día que toca hoy.
- **Calendario:** los administradores configuran hora, lugar, responsable e indicaciones de cada noche.
- **Novena:** oraciones, consideración de cada día y gozos, con modo de texto grande.
- **Familia:** integrantes, asistencia del día, cuotas pagadas, bingos y permisos (admins).
- Fechas calculadas siempre en hora de Colombia y diseño adaptado a celular.

## Estructura

```
src/
├── api/          # Cliente HTTP, endpoints y tipos
├── context/      # Sesión (AuthContext) y datos compartidos (NovenaDataContext)
├── layouts/      # Barra lateral y encabezado
├── pages/        # Una página por ruta
├── components/   # Componentes reutilizables (family/ para la sección Familia)
├── data/         # Textos de la novena y lista de villancicos
├── utils/        # Fechas, formato de dinero, nombres
└── styles/
```

## Rutas

| Ruta | Página |
|---|---|
| `/login`, `/registro` | Acceso |
| `/` | Resumen |
| `/calendario` | Calendario |
| `/novena` | Lectura de la novena |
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
