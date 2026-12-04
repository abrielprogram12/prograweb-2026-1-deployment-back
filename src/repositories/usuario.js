import sequelize from '../config/database.js';
import { Usuario as model, Prediccion, Partido } from '../models/relaciones.js';
import RepositoryBase from './RepositoryBase.js';

class UsuarioRepository extends RepositoryBase {
    // Usuarios con sus predicciones y el partido de cada una, en una sola consulta
    async findAllConPredicciones() {
        try {
            return await this.model.findAll({
                include: [{
                    model: Prediccion,
                    as: 'predicciones',
                    include: [{ model: Partido, as: 'partido' }]
                }],
                order: [['id', 'ASC']]
            });
        } catch (error) {
            console.log(error)
            return []
        }
    }

    async findByCorreo(correo) {
        try {
            return await this.model.findOne({
                where: sequelize.where(
                    sequelize.fn('lower', sequelize.col('correo')),
                    correo?.toLowerCase()
                )
            });
        } catch (error) {
            console.log(error)
            return null
        }
    }
}

const repository = new UsuarioRepository(model);

export default repository;
