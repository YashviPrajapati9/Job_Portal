
const express = require('express');
const router = express.Router();

const { registerUser, loginUser } = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

const User = require('../models/User');
// Registration API
router.post('/register', registerUser);
// Candidate login
router.post('/login', loginUser);
// Protected candidate profile
router.get('/profile', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    res.status(200).json({
      message: 'Profile fetched successfully',
      user
    });

  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch profile'
    });
  }
});

module.exports = router;
