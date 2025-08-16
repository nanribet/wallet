const { Wallet } = require("ethers");
const crypto = require("crypto");

function generateWallet() {
  const wallet = Wallet.createRandom();
  const address = wallet.address;
  const privateKey = wallet.privateKey;
  return {
    address,
    privateKey
  };
}

module.exports = { generateWallet };