const exprees = require('express');
const router = exprees.Router();
const {registerUser, loginUser} = require('../controller/authController');
const  {validateInput}  = require('../middleware/userMiddleware');

// Register route
router.post('/register', validateInput, registerUser);
router.post('/login', validateInput, loginUser);

module.exports = router;