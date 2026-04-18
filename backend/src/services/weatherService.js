const Weather = require('../models/Weather');

/**
 * Salva uma nova leitura da estação interna (ESP32).
 */
const createWeatherData = async (payload) => {
  const weather = new Weather(payload);
  return weather.save();
};

/**
 * Busca a última leitura salva.
 */
const getLatestWeatherData = async () => {
  return Weather.findOne().sort({ createdAt: -1 });
};

/**
 * Busca histórico ordenado da mais recente para a mais antiga.
 */
const getWeatherHistory = async (limit = 50) => {
  return Weather.find().sort({ createdAt: -1 }).limit(limit);
};

module.exports = {
  createWeatherData,
  getLatestWeatherData,
  getWeatherHistory
};
