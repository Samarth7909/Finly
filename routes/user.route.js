const express = require('express');
const router = express.Router();
const { signup, validateSignup, login, logout,validateLogin } = require('../Controllers/user.controller.js');

router.get('/', (req, res) => {
    res.render('Pages/signup', { title: 'finly', errors: req.flash('error') });
});
router.get('/login', (req, res) => {
    res.render('Pages/login', { title: 'sign in', errors: req.flash('error') });
});
router.get('/signup', (req, res) => {
    res.render('Pages/signup', { title: 'signup', errors: req.flash('error') });
});
router.post('/signup', validateSignup, signup);
// router.post('/login',validateLogin, login);
router.post('/login', login);
router.get('/logout', logout);

module.exports = router;


// router.get('/',getUser);
// router.put('/:id', updateUser);
// router.delete('/:id', deleteUser);
// router.post('/', createUser);