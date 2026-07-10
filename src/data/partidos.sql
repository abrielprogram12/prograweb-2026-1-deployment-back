-- Tabla partido
CREATE TABLE IF NOT EXISTS partido (
    id              SERIAL PRIMARY KEY,
    etapa           VARCHAR(20) NOT NULL,
    equipo1         VARCHAR(50) NOT NULL,
    equipo2         VARCHAR(50) NOT NULL,
    fecha           DATE NOT NULL,
    pvictoria       NUMERIC(4,2) NOT NULL,
    pempate         NUMERIC(4,2) NOT NULL,
    pderrota        NUMERIC(4,2) NOT NULL,
    marcador_real1  INT,
    marcador_real2  INT
);

INSERT INTO partido (id, etapa, equipo1, equipo2, fecha, pvictoria, pempate, pderrota, marcador_real1, marcador_real2) VALUES
(1,  'Grupos', 'Argentina',    'Arabia Saudita', '2026-06-13', 0.75, 0.15, 0.10, NULL, NULL),
(2,  'Grupos', 'Francia',      'Australia',      '2026-06-14', 0.70, 0.20, 0.10, NULL, NULL),
(3,  'Grupos', 'Brasil',       'Serbia',         '2026-06-15', 0.68, 0.22, 0.10, NULL, NULL),
(4,  'Grupos', 'España',       'Costa Rica',     '2026-06-16', 0.72, 0.18, 0.10, NULL, NULL),
(5,  'Grupos', 'Alemania',     'Japón',          '2026-06-17', 0.55, 0.25, 0.20, NULL, NULL),
(6,  '16vos',  'Inglaterra',   'Senegal',        '2026-06-29', 0.60, 0.25, 0.15, NULL, NULL),
(7,  '8vos',   'Países Bajos', 'Estados Unidos', '2026-07-05', 0.58, 0.22, 0.20, NULL, NULL),
(8,  '4tos',   'Croacia',      'Bélgica',        '2026-07-10', 0.45, 0.25, 0.30, NULL, NULL),
(9,  'Semis',  'Portugal',     'Marruecos',      '2026-07-14', 0.55, 0.25, 0.20, NULL, NULL),
(10, 'Final',  'Argentina',    'Francia',        '2026-07-19', 0.40, 0.30, 0.30, NULL, NULL);

-- Sincroniza la secuencia del SERIAL tras insertar ids explícitos
SELECT setval(pg_get_serial_sequence('partido', 'id'), (SELECT MAX(id) FROM partido));
