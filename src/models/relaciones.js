import Usuario from './usuario.js';
import Partido from './partido.js';
import Prediccion from './prediccion.js';

// usuarios 1 ----> N predicciones N <---- 1 partidos
// (prediccion es la tabla intermedia: un usuario predice muchos partidos)

Usuario.hasMany(Prediccion, { foreignKey: 'usuarioId', as: 'predicciones', onDelete: 'CASCADE' });
Prediccion.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'usuario' });

Partido.hasMany(Prediccion, { foreignKey: 'partidoId', as: 'predicciones', onDelete: 'CASCADE' });
Prediccion.belongsTo(Partido, { foreignKey: 'partidoId', as: 'partido' });

export { Usuario, Partido, Prediccion };
