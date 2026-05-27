require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const userRoutes = require('./routes/users');
const postRoutes = require('./routes/posts');

const app = express();

// Cho phép API đọc dữ liệu dạng JSON từ body request
app.use(express.json());

app.use('/users', userRoutes);
app.use('/posts', postRoutes);

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Đã kết nối MongoDB thành công');
    const port = process.env.PORT || 3000;
    app.listen(port, () => {
      console.log(`Server đang chạy tại port ${port}`);
    });
  })
  .catch((err) => {
    console.error('Lỗi kết nối DB:', err);
  });