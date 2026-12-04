class RepositoryBase {
    constructor(model) {
        this.model = model;
    }

    async findAll(options = {}) {
        try {
            return await this.model.findAll(options);
        } catch (error) {
            console.log(error)
            return null
        }
    }

    async create(entity) {
        try {
            return await this.model.create(entity);
        } catch (error) {
            console.log(error)
            return null
        }
    }

    async findOne(id, options = {}) {
        try {
            return await this.model.findOne({
                ...options,
                where: { id: id}
            });
        } catch (error) {
            console.log(error)
            return null
        }
    }

    async update(entity, id) {
        try {
            return await this.model.update(entity, {
                where: { id: id}
            });
        } catch (error) {
            console.log(error)
            return null
        }
    }

    async remove(id) {
        try {
            return await this.model.destroy({
                where: { id: id}
            });
        } catch (error) {
            console.log(error)
            return null
        }
    }
}

export default RepositoryBase;