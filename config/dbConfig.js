

// require the database configuration
const { Pool } = require('pg');
// bring in environment variables
require('dotenv').config();

// pending
// const isProduction = process.env.NODE_ENV === 'production';
// //pending
// const connectionString = `postgres://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_DATABASE}`;

// right work
const pool = new Pool({ 
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});


module.exports =  pool ; 