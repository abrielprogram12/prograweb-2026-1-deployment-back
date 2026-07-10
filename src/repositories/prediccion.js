import model from '../models/prediccion.js';
import RepositoryBase from './RepositoryBase.js';

class PrediccionRepository extends RepositoryBase {
    async findByUsuario(usuarioId) {
        try {
            return await this.model.findAll({
                where: { usuarioId: parseInt(usuarioId) }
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
                }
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

const repository = new PrediccionRepository(model);

export default repository;
