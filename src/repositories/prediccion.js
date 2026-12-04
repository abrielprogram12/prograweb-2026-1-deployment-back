import { Prediccion, Partido } from '../models/relaciones.js';
import RepositoryBase from './RepositoryBase.js';

// La predicción siempre se trae con su partido (JOIN resuelto por Sequelize)
const includePartido = [{ model: Partido, as: 'partido' }];

class PrediccionRepository extends RepositoryBase {
    async findOne(id) {
        return super.findOne(id, { include: includePartido });
    }

    async findByUsuario(usuarioId) {
        try {
            return await this.model.findAll({
                where: { usuarioId: parseInt(usuarioId) },
                include: includePartido,
                order: [['id', 'ASC']]
            });
        } catch (error) {
            console.log(error)
            return []
        }
    }

    async findByUsuarioAndPartido(usuarioId, partidoId) {
        try {
            return await this.model.findOne({
                where: {
                    usuarioId: parseInt(usuarioId),
                    partidoId: parseInt(partidoId)
                },
                include: includePartido
            });
        } catch (error) {
            console.log(error)
            return null
        }
    }

    async findByPartido(partidoId) {
        try {
            return await this.model.findAll({
                where: { partidoId: parseInt(partidoId) }
            });
        } catch (error) {
            console.log(error)
            return []
        }
    }
}

const repository = new PrediccionRepository(Prediccion);

export default repository;
