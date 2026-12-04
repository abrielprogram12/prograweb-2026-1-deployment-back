import { Partido as model } from '../models/relaciones.js'
import RepositoryBase from './RepositoryBase.js'

class PartidoRepository extends RepositoryBase {
    async setMarcadorReal(id, marcadorReal) {
        try {
            const partido = await this.findOne(id);
            if (!partido) return null;
            partido.marcadorReal = marcadorReal;
            await partido.save();
            return partido;
        } catch (error) {
            console.log(error)
            return null
        }
    }
}

const repository = new PartidoRepository(model);

export default repository;
