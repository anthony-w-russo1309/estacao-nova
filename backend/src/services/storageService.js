/**
 * Centraliza regras de normalização para leitura de query/entrada.
 */
const parseLimit = (value, fallback = 50, max = 500) => {
  const parsed = Number.parseInt(value, 10);

  if (Number.isNaN(parsed) || parsed <= 0) {
    return fallback;
  }

  return Math.min(parsed, max);
};

module.exports = {
  parseLimit
};
