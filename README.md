# Backend - Mundial API

API REST en Node + Express con persistencia en PostgreSQL (Sequelize). En producción la BD es Neon (nube) y la API se despliega en Vercel.

## Scripts
- `npm install`
- `npm run dev` — modo desarrollo con nodemon
- `npm start` — modo producción

Servidor por defecto en `http://localhost:3005`.

## Base de datos
- Modelos Sequelize: `usuario`, `partido`, `prediccion` (asociaciones en `src/models/relaciones.js`: usuario 1—N predicción N—1 partido).
- Conexión: variable `DATABASE_URL` (ver `src/config/database.js`); sin ella usa el Postgres local `partidosdb`.
- `npm run migrate` recrea las tablas y carga los datos semilla (**borra los datos existentes**).
- Ningún dato está en memoria ni en el código de las respuestas: cada endpoint consulta la BD en cada petición (`Cache-Control: no-store`).

## Endpoints

### Autenticación
- `POST /auth/registrar` — body: `{ nombre, correo, password }`
- `POST /auth/login` — body: `{ correo, password }`

### Partidos
- `GET /partido` — lista todos los partidos
- `GET /partido/:id` — detalle de un partido
- `PUT /partido/:id/marcador` (admin) — body: `{ equipo1, equipo2 }`

### Usuarios
- `GET /auth/usuarios` (admin) — usuarios con totalPredicciones, resueltas, aciertos

### Predicciones (auth, no admin)
- `GET /prediccion` — lista mis predicciones
- `GET /prediccion/partido/:partidoId` — mi predicción para un partido
- `POST /prediccion` — body: `{ partidoId, equipo1, equipo2 }`
- `DELETE /prediccion/:id`

El token JWT debe enviarse en `Authorization: Bearer <token>`.
