
/**
 * Defines a User schema with email and password.

unique: true ensures no duplicate emails.

The model represents the users collection in MongoDB.
 * 
 */
const {Schema, model} = require('mongoose');

const UserSchema = new Schema({
    email:{type:String, required:true, unique:true},
    password:{type:String, required:true}
});

const user = model('User', UserSchema);
module.exports = user;