import sequelize from '../config/database.js';
import { DataTypes } from 'sequelize';

const Prediccion = sequelize.define('prediccion', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    usuarioId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    partidoId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    marcadorPredicho: {
        type: DataTypes.JSONB,
        allowNull: false
    }
})

export default Prediccion;
