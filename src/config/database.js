import Sequelize from 'sequelize'
import pg from 'pg'

// Si existe DATABASE_URL (ej. Neon/Vercel) se usa ese connection string con SSL;
// si no, se conecta al Postgres local de desarrollo.

const url = process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_pKCVMJ4Ww5Sd@ep-frosty-feather-ate187n4-pooler.c-9.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require'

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
