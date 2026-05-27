const User = require('../models/User');

const auth = async (req, res, next) => {
  try {
    const apiKey = req.query.apiKey; 
    if (!apiKey) {
      return res.status(401).json({ error: 'Vui lòng cung cấp apiKey trên query.' }); 
    }

    // Tìm user có chứa apiKey này trong mongo
    const user = await User.findOne({ apiKey });
    if (!user) {
      return res.status(401).json({ error: 'apiKey không hợp lệ hoặc không xác thực được.' }); 
    }

    // Gắn thông tin user vào request để các hàm phía sau sử dụng
    req.user = user;
    next();
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server khi xác thực.' });
  }
};

module.exports = auth;