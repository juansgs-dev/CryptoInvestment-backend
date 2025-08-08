import axios from 'axios';
import envs from '../../config/envs.js';
import Cryptocurrency from '../models/Cryptocurrency.js';
import CryptoPriceHistory from '../models/CryptoPriceHistory.js';

const api = axios.create({
    baseURL: envs.BASE_URL,
    headers: {
        'X-CMC_PRO_API_KEY': envs.API_KEY,
    },
});

/**
 * Actualiza las criptomonedas y sus precios desde CoinMarketCap.
 */
export const updateCryptosFromAPI = async (limit = 10) => {
    try {
        const listingsRes = await api.get(`/cryptocurrency/listings/latest`, {
            params: {
                start: 1,
                limit,
                convert: 'USD',
            },
            logging: false
        });

        const cryptos = listingsRes.data.data;

        for (const crypto of cryptos) {
            const { id, name, symbol, slug, quote, date_added } = crypto;

            const infoRes = await api.get(`/cryptocurrency/info`, {
                params: { id },
                logging: false
            });

            const info = infoRes.data.data[id];

            const tags = info.tags?.join(', ');
            const category = info.category || null;
            const description = info.description || null;
            const logo_url = info.logo || null;
            const platform_name = info.platform?.name || null;
            const platform_token_address = info.platform?.token_address || null;

            await Cryptocurrency.upsert({
                id,
                name,
                symbol,
                slug,
                category,
                description,
                logo_url,
                date_added,
                tags,
                platform_name,
                platform_token_address,
            }, { logging: false });

            const timestamp = new Date();
            const existing = await CryptoPriceHistory.findOne({
                where: { cryptocurrency_id: id, timestamp },
                logging: false
            });

            if (!existing) {
                const quoteUSD = quote?.USD;
                await CryptoPriceHistory.create({
                    cryptocurrency_id: id,
                    timestamp,
                    price_usd: quoteUSD?.price,
                    volume_24h_usd: quoteUSD?.volume_24h,
                    market_cap_usd: quoteUSD?.market_cap,
                    percent_change_1h: quoteUSD?.percent_change_1h,
                    percent_change_24h: quoteUSD?.percent_change_24h,
                    percent_change_7d: quoteUSD?.percent_change_7d,
                }, { logging: false });
            }
        }

        console.log(`[✔] Actualización completada correctamente`);
    } catch (err) {
        console.error('[✖] Error actualizando desde la API:', err.response?.data || err.message);
    }
};
