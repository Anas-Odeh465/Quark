const config = require('../Configuration/config');
const {Pool} = require('pg');

const pool = new Pool({
    user: config.DB_USER,
    host: config.DB_HOST,
    database: config.DB_NAME,
    password: config.DB_PASSWORD,
    port: config.DB_PORT,
});

pool.connect().then(() => console.log("✅ PG Connected"))
.catch((err) => console.error("❌ Connection error:", err));

module.exports = pool;