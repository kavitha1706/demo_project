require('dotenv').config();

CONFIG = {};

CONFIG.DB_PORT = process.env.DB_PORT;
CONFIG.DB_HOST = process.env.DB_HOST
CONFIG.DB_USER = process.env.DB_USER
CONFIG.DB_PASSWORD = process.env.DB_PASSWORD
CONFIG.DB_NAME = process.env.DB_NAME