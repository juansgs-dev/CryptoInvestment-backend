import { DataTypes } from 'sequelize';
import { connectToDatabase } from '../../config/index.js';

const Cryptocurrency = connectToDatabase().define('Cryptocurrency', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    allowNull: false
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  symbol: {
    type: DataTypes.STRING(20),
    allowNull: false
  },
  slug: {
    type: DataTypes.STRING(100)
  },
  category: {
    type: DataTypes.STRING(50)
  },
  description: {
    type: DataTypes.TEXT
  },
  logo_url: {
    type: DataTypes.TEXT
  },
  date_added: {
    type: DataTypes.DATE
  },
  tags: {
    type: DataTypes.TEXT
  },
  platform_name: {
    type: DataTypes.STRING(100)
  },
  platform_token_address: {
    type: DataTypes.STRING(200)
  }
}, {
  tableName: 'cryptocurrencies',
  timestamps: false
});

export default Cryptocurrency;
