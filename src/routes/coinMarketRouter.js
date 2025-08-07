import { getCryptos, getCryptoInfo } from '../app/controller/coinmarket/coinMarketController.js';

/**
 * Routes for managing CoinMarketCap data.
 *
 * @param {Object} fastify - Fastify instance.
 */
const coinMarketRouter = async (fastify) => {s
  fastify.get('/cryptos', {
    handler: getCryptos,
  });

  fastify.get('/crypto-info', {
    handler: getCryptoInfo,
  });
};

export default coinMarketRouter;
