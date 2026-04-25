const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  if (!req.session.userId) return res.redirect('/user/login');
  res.render('Pages/dashboard', { email: req.session.email });
});

module.exports = router;
