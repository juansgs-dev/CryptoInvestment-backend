import { DataTypes } from 'sequelize';
import { connectToDatabase } from '../../config/index.js';
import Cryptocurrency from './Cryptocurrency.js';

const CryptoPriceHistory = connectToDatabase().define('CryptoPriceHistory', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  cryptocurrency_id: {
    type: DataTypes.INTEGER,
    references: {
      model: Cryptocurrency,
      key: 'id'
    }
  },
  timestamp: {
    type: DataTypes.DATE,
    allowNull: false
  },
  price_usd: {
    type: DataTypes.DECIMAL(18, 8)
  },
  volume_24h_usd: {
    type: DataTypes.DECIMAL(18, 2)
  },
  market_cap_usd: {
    type: DataTypes.DECIMAL(18, 2)
  },
  percent_change_1h: {
    type: DataTypes.DECIMAL(10, 2)
  },
  percent_change_24h: {
    type: DataTypes.DECIMAL(10, 2)
  },
  percent_change_7d: {
    type: DataTypes.DECIMAL(10, 2)
  }
}, {
  tableName: 'crypto_price_history',
  timestamps: false,
  indexes: [
    {
      unique: true,
      fields: ['cryptocurrency_id', 'timestamp']
    }
  ]
});

// Relación manual si la necesitas:
Cryptocurrency.hasMany(CryptoPriceHistory, { foreignKey: 'cryptocurrency_id' });
CryptoPriceHistory.belongsTo(Cryptocurrency, { foreignKey: 'cryptocurrency_id' });

export default CryptoPriceHistory;
