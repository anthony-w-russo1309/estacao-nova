const express = require('express');
const { getExternalWeather } = require('../controllers/externalController');

const router = express.Router();

router.get('/', getExternalWeather);

module.exports = router;
