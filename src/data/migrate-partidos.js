import sequelize from '../config/database.js';
import Partido from '../models/partido.js';
import Usuario from '../models/usuario.js';
import Prediccion from '../models/prediccion.js';

const partidos = [
    { id: 1,  etapa: 'Grupos', equipo1: 'Argentina',    equipo2: 'Arabia Saudita', fecha: '2026-06-13', pvictoria: 0.75, pempate: 0.15, pderrota: 0.10, marcadorReal: null },
    { id: 2,  etapa: 'Grupos', equipo1: 'Francia',      equipo2: 'Australia',      fecha: '2026-06-14', pvictoria: 0.70, pempate: 0.20, pderrota: 0.10, marcadorReal: null },
    { id: 3,  etapa: 'Grupos', equipo1: 'Brasil',       equipo2: 'Serbia',         fecha: '2026-06-15', pvictoria: 0.68, pempate: 0.22, pderrota: 0.10, marcadorReal: null },
    { id: 4,  etapa: 'Grupos', equipo1: 'España',       equipo2: 'Costa Rica',     fecha: '2026-06-16', pvictoria: 0.72, pempate: 0.18, pderrota: 0.10, marcadorReal: null },
    { id: 5,  etapa: 'Grupos', equipo1: 'Alemania',     equipo2: 'Japón',          fecha: '2026-06-17', pvictoria: 0.55, pempate: 0.25, pderrota: 0.20, marcadorReal: null },
    { id: 6,  etapa: '16vos',  equipo1: 'Inglaterra',   equipo2: 'Senegal',        fecha: '2026-06-29', pvictoria: 0.60, pempate: 0.25, pderrota: 0.15, marcadorReal: null },
    { id: 7,  etapa: '8vos',   equipo1: 'Países Bajos', equipo2: 'Estados Unidos', fecha: '2026-07-05', pvictoria: 0.58, pempate: 0.22, pderrota: 0.20, marcadorReal: null },
    { id: 8,  etapa: '4tos',   equipo1: 'Croacia',      equipo2: 'Bélgica',        fecha: '2026-07-10', pvictoria: 0.45, pempate: 0.25, pderrota: 0.30, marcadorReal: null },
    { id: 9,  etapa: 'Semis',  equipo1: 'Portugal',     equipo2: 'Marruecos',      fecha: '2026-07-14', pvictoria: 0.55, pempate: 0.25, pderrota: 0.20, marcadorReal: null },
    { id: 10, etapa: 'Final',  equipo1: 'Argentina',    equipo2: 'Francia',        fecha: '2026-07-19', pvictoria: 0.40, pempate: 0.30, pderrota: 0.30, marcadorReal: null }
];

// Passwords: admin123 / 1234 / 1234 (bcrypt, ver CLAUDE.md)
const usuarios = [
    { id: 1, nombre: 'Administrador', correo: 'admin@admin.com',       password: '$2b$10$SnPH4X35AzD.Zr0tPAP0R.ycgUmX3oQxC5.xme1DHXUIOkFXJAYPG', rol: 'admin' },
    { id: 2, nombre: 'Juan Carlos',   correo: 'jromaina@ulima.edu.pe', password: '$2b$10$fPpOoEj76PUekRz3ujw46.PGkr3ctaOiQ5JQbzpzYmcPvMTWKDsCG', rol: 'usuario' },
    { id: 3, nombre: 'Eduardo',       correo: 'eduardo@live.com',      password: '$2b$10$P4bu0sfgIBqmIbSPCYTgc.32dPw480dVZ4z/ocMt7drtIl94TDDxi', rol: 'usuario' }
];

async function migrate() {
    try {
        // Recrea las tablas según los modelos y carga la data semilla
        await sequelize.sync({ force: true });
        await Partido.bulkCreate(partidos);
        await Usuario.bulkCreate(usuarios);

        // Sincroniza las secuencias de los ids tras insertar ids explícitos
        for (const tabla of ['partidos', 'usuarios']) {
            await sequelize.query(
                `SELECT setval(pg_get_serial_sequence('${tabla}', 'id'), (SELECT MAX(id) FROM ${tabla}))`
            );
        }
        await sequelize.query(
            `SELECT setval(pg_get_serial_sequence('prediccions', 'id'), 1, false)`
        );

        console.log(`Migración completada: ${partidos.length} partidos y ${usuarios.length} usuarios insertados.`);
    } catch (error) {
        console.error('Error en la migración:', error);
        process.exitCode = 1;
    } finally {
        await sequelize.close();
    }
}

migrate();
