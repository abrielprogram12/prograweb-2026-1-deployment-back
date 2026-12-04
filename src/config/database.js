import Sequelize from 'sequelize'
import pg from 'pg'

// Si existe DATABASE_URL (Neon/Vercel, configurada como variable de entorno) se usa esa cadena con SSL;
// si no, se conecta al Postgres local de desarrollo. La cadena NO debe escribirse en el código.

const url = process.env.DATABASE_URL

const sequelize = url
    ? new Sequelize(url, {
        dialect: 'postgres',
        dialectModule: pg,
        // SSL solo para Postgres en la nube (Neon); un Postgres local no lo usa
        dialectOptions: /localhost|127\.0\.0\.1/.test(url)
            ? {}
            : { ssl: { require: true, rejectUnauthorized: false } },
        pool: { max: 2 }
    })
    : new Sequelize('partidosdb', 'postgres', '1234', {
        host: 'localhost',
        port: 5432,
        dialect: 'postgres',
        dialectModule: pg
    });

export default sequelize;
