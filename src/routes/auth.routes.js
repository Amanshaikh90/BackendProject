const express = require('express')
const authUser=require('../controllers/auth.controller');


const router = express.Router();

router.post('/register',authUser.registerUser);
router.post('/login',authUser.loginUser);
router.post('/logout',authUser.logoutUser);

module.exports = router;