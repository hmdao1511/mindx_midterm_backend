const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  userName: { type: String, required: true },
  email: { type: String, required: true, unique: true }, 
  password: { type: String, required: true }, 
  apiKey: { type: String } // lưu api key tự sinh ra lúc login
});

module.exports = mongoose.model('User', userSchema);