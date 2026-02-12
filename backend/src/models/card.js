const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Card extends Model {
    static associate(models) {
      Card.belongsTo(models.User, {
        foreignKey: "userId",
        as: "user",
        onDelete: "cascade",
      });

      Card.hasMany(models.Order, {
        foreignKey: "cardId",
        as: "orders",
        onDelete: "cascade",
      });
    }
  }

  Card.init(
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      image: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      condition: {
        type: DataTypes.ENUM("new", "used", "damaged"),
        allowNull: false,
        defaultValue: "used",
      },

      price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },

      city: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      isSold: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
    },
    {
      sequelize,
      modelName: "Card",
    },
  );

  return Card;
};
