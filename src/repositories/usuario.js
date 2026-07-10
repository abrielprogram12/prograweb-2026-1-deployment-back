import sequelize from '../config/database.js';
import model from '../models/usuario.js';
import RepositoryBase from './RepositoryBase.js';

class UsuarioRepository extends RepositoryBase {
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
