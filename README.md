# Crypto Wallet Registration API

This is a Node.js REST API that allows users to register and log in, while automatically generating a secure Ethereum wallet for each user. The private key is encrypted before being stored in a PostgreSQL database.

---

##  Features

-  User registration with password hashing
-  Automatic Ethereum wallet generation (using `ethers.js`)
-  AES-256 encryption of private keys
-  PostgreSQL database integration
-  Docker support for local development

---

##  Tech Stack

- Node.js + Express
- PostgreSQL
- Docker + Docker Compose
- Ethers.js (Ethereum wallet generation)
- Bcrypt (password hashing)
- Crypto (private key encryption)

---

##  Installation

```bash
npm install
