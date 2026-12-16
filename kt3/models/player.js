'use strict'
const { Model } = require('sequelize')

module.exports = (sequelize, DataTypes) => {
  class Player extends Model {
    static associate(models) {
      Player.belongsTo(models.Team, {
        foreignKey: 'teamId',
        as: 'team',
      })
    }
  }

  Player.init(
    {
      nickname: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      teamId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Teams',
          key: 'id',
        },
      },
    },
    {
      sequelize,
      modelName: 'Player',
    }
  )

  return Player
}
