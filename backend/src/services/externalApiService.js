const axios = require('axios');

/**
 * Consulta o Open-Meteo e normaliza o retorno para a API interna.
 */
const fetchExternalWeather = async (latitude, longitude) => {
  const response = await axios.get('https://api.open-meteo.com/v1/forecast', {
    params: {
      latitude,
      longitude,
      current: 'temperature_2m,relative_humidity_2m,surface_pressure,wind_speed_10m,wind_direction_10m'
    }
  });

  const current = response.data?.current || {};

  return {
    temperature: current.temperature_2m ?? null,
    humidity: current.relative_humidity_2m ?? null,
    pressure: current.surface_pressure ?? null,
    windSpeed: current.wind_speed_10m ?? null,
    windDirection: current.wind_direction_10m != null ? String(current.wind_direction_10m) : null,
    source: 'open-meteo'
  };
};

module.exports = {
  fetchExternalWeather
};
