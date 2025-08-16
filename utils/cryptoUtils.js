const bcrypt = require("bcrypt");
const crypto = require("crypto");

async function hashPassword(password) {
  return await bcrypt.hash(password, 10);
}

function encryptPrivateKey(privateKey, secret) {
  const cipher = crypto.createCipher("aes-256-cbc", secret);
  let encrypted = cipher.update(privateKey, "utf8", "hex");
  encrypted += cipher.final("hex");
  return encrypted;
}

module.exports = { hashPassword, encryptPrivateKey };