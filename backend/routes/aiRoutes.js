const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { generateTasks } = require('../controllers/aiController');

router.post('/generate-tasks', protect, generateTasks);

module.exports = router;
