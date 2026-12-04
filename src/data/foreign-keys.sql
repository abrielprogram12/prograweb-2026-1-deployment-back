-- Agrega las llaves foráneas a las tablas ya existentes en Neon SIN borrar datos.
-- Ejecutar en el SQL Editor de Neon (una sola vez).

-- 1) Borra predicciones huérfanas (si las hubiera) para que las FK se puedan crear
DELETE FROM prediccions WHERE "usuarioId" NOT IN (SELECT id FROM usuarios);
DELETE FROM prediccions WHERE "partidoId" NOT IN (SELECT id FROM partidos);

-- 2) Llaves foráneas (mismos nombres que genera Sequelize)
ALTER TABLE prediccions
  ADD CONSTRAINT "prediccions_usuarioId_fkey" FOREIGN KEY ("usuarioId")
  REFERENCES usuarios (id) ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE prediccions
  ADD CONSTRAINT "prediccions_partidoId_fkey" FOREIGN KEY ("partidoId")
  REFERENCES partidos (id) ON UPDATE CASCADE ON DELETE CASCADE;
