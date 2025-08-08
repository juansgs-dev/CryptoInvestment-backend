import Cryptocurrency from '../../models/Cryptocurrency.js';
import CryptoPriceHistory from '../../models/CryptoPriceHistory.js';


/**
 * Obtiene todas las criptomonedas disponibles.
 * @param {import('fastify').FastifyRequest} request 
 * @param {import('fastify').FastifyReply} reply 
 */
export const getCryptos = async (request, reply) => {
  try {
    const cryptos = await Cryptocurrency.findAll({
      attributes: ['id', 'name', 'slug', 'symbol', 'logo_url']
    });

    reply.send(cryptos);
  } catch (error) {
    reply.status(500).send({ error: 'Error al obtener criptomonedas', details: error.message });
  }
};

/**
 * Obtiene información detallada de una criptomoneda por slug.
 * @param {import('fastify').FastifyRequest} request 
 * @param {import('fastify').FastifyReply} reply 
 */
/**
 * Obtiene información detallada de una criptomoneda por slug.
 * @param {import('fastify').FastifyRequest} request 
 * @param {import('fastify').FastifyReply} reply 
 */
export const getCryptoInfo = async (request, reply) => {
  const { symbol } = request.query;

  if (!symbol) {
    return reply.status(400).send({ error: 'Debe proporcionar symbol' });
  }

  try {
    const crypto = await Cryptocurrency.findOne({ where: { symbol } });

    if (!crypto) {
      return reply.status(404).send({ error: 'Criptomoneda no encontrada' });
    }

    const history = await CryptoPriceHistory.findAll({
      where: { cryptocurrency_id: crypto.id },
      order: [['timestamp', 'DESC']],
      attributes: ['timestamp', 'price_usd']
    });

    const current_price_usd = history.length > 0 ? history[0].price_usd : null;

    reply.send({
      id: crypto.id,
      slug: crypto.slug,
      name: crypto.name,
      symbol: crypto.symbol,
      description: crypto.description,
      logo_url: crypto.logo_url,
      current_price_usd,
      history
    });
  } catch (error) {
    reply.status(500).send({
      error: 'Error al obtener la información de la criptomoneda',
      details: error.message
    });
  }
};

