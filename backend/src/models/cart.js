const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Cart extends Model {
    static associate(models) {
      Cart.belongsTo(models.User, {
        foreignKey: "userId",
        as: "user",
        onDelete: "cascade",
      });

      Cart.belongsTo(models.Card, {
        foreignKey: "cardId",
        as: "card",
        onDelete: "cascade",
      });
    }
  }

  Cart.init(
    {
      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
      },
    },
    {
      sequelize,
      modelName: "Cart",
    },
  );

  return Cart;
};
