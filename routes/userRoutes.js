const express = require('express');
const { registerUser, loginUser, getCurrentUser } = require('../controllers/userController');
const path = require('path');
const router = express.Router();

router.post('/register', registerUser);

router.post('/login', loginUser);

router.get('/current', getCurrentUser);

router.get('/dashboard', (req, res) => {
    res.render('dashboard', { title: 'Dashboard' });
});

module.exports = router;