const express = require('express');
const Post = require('../models/Post');
const auth = require('../middleware/auth');
const router = express.Router();

// Middleware 'auth' để chèn vào đây để bắt buộc phải có apiKey 
router.post('/', auth, async (req, res) => {
  try {
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ error: 'Content là bắt buộc.' });
    }

    const newPost = new Post({
      userId: req.user._id, // Lấy id từ user đã xác thực qua apiKey 
      content
    });

    await newPost.save();
    res.status(201).json(newPost);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const postId = req.params.id; 
    const { content } = req.body;

    let post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ error: 'Không tồn tại bài post này.' });
    }

    // Đảm bảo chỉ người tạo mới được sửa
    if (post.userId !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Bạn không có quyền sửa bài post này.' });
    }

    // Cập nhật content post
    post.content = content || post.content;
    await post.save(); // updatedAt sẽ tự động được cập nhật nhờ cấu hình Mongoose

    res.status(200).json({ message: 'Cập nhật thành công', post });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;