const pool = require('../config/dbConfig');

const createUser = async (user)=>{
    const {name, password,walletAddress, privateKey} = user;
    const query = `INSERT INTO users (name, password, wallet_address, private_key) VALUES ($1, $2, $3, $4) RETURNING *;`;
    const values = [name, password, walletAddress, privateKey];
    const result = await pool.query(query, values);
    return result.rows[0];
};

const getUserByUsername = async (name) => {
    const result = await pool.query("SELECT * FROM users WHERE name = $1", [name]);
    return result.rows[0];
}

module.exports = {
    createUser,
    getUserByUsername
};