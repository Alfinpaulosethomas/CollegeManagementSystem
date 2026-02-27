const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Fee = sequelize.define('Fee', {
  totalFee: { type: DataTypes.FLOAT, allowNull: false },
  paidFee: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 0 },
  balanceFee: {
    type: DataTypes.VIRTUAL,
    get() {
      return this.totalFee - this.paidFee;
    }
  }
});

module.exports = Fee;
