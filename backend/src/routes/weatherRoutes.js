const express = require('express');
const {
  postWeatherData,
  getLatestWeather,
  getHistory,
  compareInternalAndExternal
} = require('../controllers/weatherController');

const router = express.Router();

router.post('/', postWeatherData);
router.get('/latest', getLatestWeather);
router.get('/history', getHistory);
router.get('/compare', compareInternalAndExternal);

module.exports = router;
