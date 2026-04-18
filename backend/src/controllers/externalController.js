const { fetchExternalWeather } = require('../services/externalApiService');

/**
 * GET /api/external
 * Retorna dados meteorológicos de uma fonte externa.
 */
const getExternalWeather = async (req, res) => {
  try {
    const { latitude, longitude } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({
        error: 'Os parâmetros latitude e longitude são obrigatórios.'
      });
    }

    const externalData = await fetchExternalWeather(latitude, longitude);
    return res.status(200).json(externalData);
  } catch (error) {
    return res.status(500).json({
      error: 'Falha ao consultar dados da API externa.',
      details: error.message
    });
  }
};

module.exports = {
  getExternalWeather
};
