const express = require('express');
const router = express.Router();
const homeController = require('../controllers/homeController');
const { isLoggedIn } = require('../middleware/authMiddleware');

router.get('/', isLoggedIn, homeController.index);

module.exports = router;
