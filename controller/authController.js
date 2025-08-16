const { createUser, getUserByUsername } = require('../models/userModel');
const { generateWallet } = require("../utils/walletUtils");
const { hashPassword, encryptPrivateKey } = require("../utils/cryptoUtils");
const bcrypt = require("bcrypt");

require('dotenv').config();

exports.registerUser = async (req,res) =>{
    try{
        const { name, password } = req.body;
        const existingUser = await getUserByUsername(name);
        if (existingUser) return res.status(409).json({message:"user already exist"});

        const passwordHash = await hashPassword(password);
        const { address, privateKey } = await generateWallet();
        const encryptedPrivateKey = encryptPrivateKey(privateKey, process.env.SECRET_KEY);

        const newUser = await createUser({
            name,
            password: passwordHash,
            walletAddress: address,
            privateKey: encryptedPrivateKey
        });
        res.status(201).json({message: "user registerd", walletAddress: newUser.wallet_address})
        console.log(newUser.wallet_address);
        
    }catch(err){
        console.error("Error during user registration:", err);
        
        res.status(500).json({message: "registeration failed"})
    }
};

exports.loginUser = async (req,res) =>{
    try{
        const { name,password } =  req.body;
        const user = await getUserByUsername(name);
        if (!user) return res.status(404).json({message:"User not found"});
        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return res.status(401).json({message:"Invalid credentials"});

        res.status(200).json({message:"login succesfull", walletAddress: user.wallet_address})
    }catch (err){
        res.status(500).json({message:"login failed"})
    }

}
generateWallet()