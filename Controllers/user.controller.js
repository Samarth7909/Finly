const User = require('../lib/models/user.model.js');
const bcrypt = require('bcrypt');
const { body, validationResult } = require('express-validator');

const validateSignup = [
  body('email', 'Enter a valid email').notEmpty().isEmail(),
  body('password', 'Password must be at least 6 characters').notEmpty().isLength({ min: 6 }),
  body('repeatPassword','repeat password must not be empty').notEmpty(),
  body('repeatPassword', 'password do not match').custom((value,{req})=>(value===req.body.password))
];

const validateLogin = [
  body('email','Email must not be empty').notEmpty(),
  body('password','password must ne not empty').notEmpty(),
];

const signup = async (req, res) => {
  try {
    const { email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.render('Pages/signup', { errors: [{ msg: 'Email already registered' }] });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await User.create({ email, password: hashedPassword });
    req.session.userId = result._id;
    req.session.email = result.email;
    res.redirect('/dashboard');
  } catch (err) {
    res.render('Pages/signup', { errors: [{ msg: 'Something went wrong. Try again.' }] });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.render('Pages/login', { errors: [{ msg: 'Invalid email or password' }] });
    }
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.render('Pages/login', { errors: [{ msg: 'Invalid email or password' }] });
    }
    req.session.userId = user._id;
    req.session.email = user.email;
    res.redirect('/dashboard');
  } catch (err) {
    res.render('Pages/login', { errors: [{ msg: 'Something went wrong. Try again.' }] });
  }
};





const logout = (req, res) => {
  req.session.destroy();
  res.redirect('/user/signup');
};

module.exports = { signup, validateSignup, login, logout };


// const createUser = async(req,res)=>{
//   await User.create({
//     email:'abc@gmail.com',password:'password'
//   });
//   res.render('user',{message:'user created', user:null});
// }

// const getUser = aysnc(req, res)=>{
//  const user = await User.findOne({email:'abc@gmail.com'});
//   res.render('user',{message:'got user', user:null});
// }

// const getAllUser = async(req,res)=>{
//   await User.findAll({email:'abc@gamil.com'});
//   res.render('user',{message:'findall user',user:null});

// }
// const updateUser = async(req, res)=>{
//   const user = await User.findOneAndUpdate({email:'abc@gmail.com'}, {email:'xyz@gmail.com'});
//   res.render('user', {message:'user updated', user:user});
// }

// const deleteUser = (req,res)=>{
//   User.findOneAndDelete({email:'abc@gmail.com'});
//   res.render('user',{message:'user deleted', user:null});
// }
