const {
  createWeatherData,
  getLatestWeatherData,
  getWeatherHistory
} = require('../services/weatherService');
const { fetchExternalWeather } = require('../services/externalApiService');
const { parseLimit } = require('../services/storageService');

/**
 * POST /api/weather
 * Recebe e persiste dados enviados pelo ESP32.
 */
const postWeatherData = async (req, res) => {
  try {
    const { temperature, humidity, pressure, windSpeed, windDirection } = req.body;

    if (temperature == null || humidity == null || pressure == null) {
      return res.status(400).json({
        error: 'temperature, humidity e pressure são obrigatórios.'
      });
    }

    const saved = await createWeatherData({
      temperature,
      humidity,
      pressure,
      windSpeed,
      windDirection
    });

    return res.status(201).json(saved);
  } catch (error) {
    return res.status(500).json({
      error: 'Falha ao salvar os dados meteorológicos.',
      details: error.message
    });
  }
};

/**
 * GET /api/weather/latest
 * Retorna o último registro de dados internos.
 */
const getLatestWeather = async (_req, res) => {
  try {
    const latest = await getLatestWeatherData();

    if (!latest) {
      return res.status(404).json({
        error: 'Nenhum dado meteorológico encontrado.'
      });
    }

    return res.status(200).json(latest);
  } catch (error) {
    return res.status(500).json({
      error: 'Falha ao buscar o último dado meteorológico.',
      details: error.message
    });
  }
};

/**
 * GET /api/weather/history
 * Retorna histórico com limite configurável via query string.
 */
const getHistory = async (req, res) => {
  try {
    const limit = parseLimit(req.query.limit);
    const history = await getWeatherHistory(limit);

    return res.status(200).json(history);
  } catch (error) {
    return res.status(500).json({
      error: 'Falha ao buscar o histórico meteorológico.',
      details: error.message
    });
  }
};

/**
 * GET /api/weather/compare
 * Compara última leitura interna com leitura externa (Open-Meteo).
 */
const compareInternalAndExternal = async (req, res) => {
  try {
    const { latitude, longitude } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({
        error: 'Os parâmetros latitude e longitude são obrigatórios.'
      });
    }

    const internal = await getLatestWeatherData();

    if (!internal) {
      return res.status(404).json({
        error: 'Não há dados internos para comparar.'
      });
    }

    const external = await fetchExternalWeather(latitude, longitude);

    const difference = {
      temperature: internal.temperature - (external.temperature ?? 0),
      humidity: internal.humidity - (external.humidity ?? 0),
      pressure: internal.pressure - (external.pressure ?? 0)
    };

    return res.status(200).json({
      internal,
      external,
      difference
    });
  } catch (error) {
    return res.status(500).json({
      error: 'Falha ao comparar dados internos e externos.',
      details: error.message
    });
  }
};

module.exports = {
  postWeatherData,
  getLatestWeather,
  getHistory,
  compareInternalAndExternal
};
