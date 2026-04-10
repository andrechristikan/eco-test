const express = require('express');
const router = express.Router();
const controller = require('../controllers/version.controller');

router.get('/', controller.version);

module.exports = router;
