const express = require('express');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const User = require('../models/User');
const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { userName, email, password } = req.body;

    if (!userName || !email || !password) {
      return res.status(400).json({ error: 'Thiếu thông tin bắt buộc.' });
    }

    // ktra email duy nhất
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email đã được sử dụng.' });
    }

    // Mã hóa mật khẩu 
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      userName,
      email,
      password: hashedPassword
    });

    await newUser.save();
    res.status(201).json({ message: 'Đăng ký thành công', userId: newUser._id });
  } catch (error) {
    res.status(500).json({ error: error.message }); 
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Email hoặc mật khẩu không đúng.' });
    }

    // So sánh mật khẩu
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Email hoặc mật khẩu không đúng.' });
    }

    const randomString = uuidv4();
    const apiKey = `mern-$${user._id}$-$${user.email}$-$${randomString}$`;

    // Cập nhật apiKey mới vào DB (mỗi lần đăng nhập thay đổi 1 lần) 
    user.apiKey = apiKey;
    await user.save();

    res.status(200).json({ 
      message: 'Đăng nhập thành công', 
      apiKey 
    });
  } catch (error) {
    res.status(500).json({ error: error.message }); 
  }
});

module.exports = router;