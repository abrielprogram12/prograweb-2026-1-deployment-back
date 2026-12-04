import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';

import usuarioRouter from './src/routes/usuario.js';
import partidoRouter from './src/routes/partido.js';
import prediccionRouter from './src/routes/prediccion.js';

const app = express();
app.use(bodyParser.json());
app.use(cors());

// Los datos vienen siempre de la BD: que el navegador no los reutilice desde caché (304/ETag)
app.set('etag', false);
app.use((req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
});

app.get('/', (req, res) => {
    return res.json({ mensaje: 'API Mundial - PostgreSQL (Sequelize)', code: 200 });
});

app.use('/auth', usuarioRouter);
app.use('/partido', partidoRouter);
app.use('/prediccion', prediccionRouter);

export default app;
