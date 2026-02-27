const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Mark = sequelize.define('Mark', {
  internalMarks: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  externalMarks: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  totalMarks: { type: DataTypes.VIRTUAL, get() { return this.internalMarks + this.externalMarks; } }
});

module.exports = Mark;
