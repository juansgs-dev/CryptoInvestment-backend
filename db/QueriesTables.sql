DROP TABLE IF EXISTS crypto_price_history CASCADE;
DROP TABLE IF EXISTS cryptocurrencies CASCADE;

CREATE TABLE cryptocurrencies (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    symbol VARCHAR(20) NOT NULL,
    slug VARCHAR(100),
    category VARCHAR(50),
    description TEXT,
    logo_url TEXT,
    date_added TIMESTAMP,
    tags TEXT,
    platform_name VARCHAR(100),
    platform_token_address VARCHAR(200)
);

CREATE TABLE crypto_price_history (
    id SERIAL PRIMARY KEY,
    cryptocurrency_id INT REFERENCES cryptocurrencies(id),
    timestamp TIMESTAMP NOT NULL,
    price_usd DECIMAL(18, 8),
    volume_24h_usd DECIMAL(18, 2),
    market_cap_usd DECIMAL(18, 2),
    percent_change_1h DECIMAL(10, 2),
    percent_change_24h DECIMAL(10, 2),
    percent_change_7d DECIMAL(10, 2),
    UNIQUE (cryptocurrency_id, timestamp)
);