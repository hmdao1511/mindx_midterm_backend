const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  userId: { type: String, required: true }, 
  content: { type: String, required: true }, 
}, { 
  timestamps: true // tự động quản lý createdAt và updatedAt
});

module.exports = mongoose.model('Post', postSchema);