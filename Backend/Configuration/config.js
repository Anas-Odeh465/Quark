require('dotenv').config({
    path: __dirname + '/../.env' 
});

const config = {
    DB_USER: process.env.DB_USER,
    DB_HOST: process.env.DB_HOST,
    DB_NAME: process.env.DB_NAME,
    DB_PASSWORD: process.env.DB_PASSWORD,
    DB_PORT: process.env.DB_PORT,
    APP_PORT: process.env.APP_PORT,
    JWT_SECRET: process.env.JWT_SECRET,
    API_PORT: process.env.API_PORT,
    SALT_ROUNDS: parseInt(process.env.SALT_ROUNDS, 10),
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
    SESSION_SECRET: process.env.SESSION_SECRET,
    MAIL_HOST: process.env.MAIL_HOST,
    MAIL_PORT: process.env.MAIL_PORT,
    MAIL_SECURE: process.env.MAIL_SECURE,
    MAIL_FROM: process.env.MAIL_FROM,
    AUTH_MAIL: process.env.AUTH_MAIL,
    AUTH_PASS: process.env.AUTH_PASS
};

module.exports = config;
