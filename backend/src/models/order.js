const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Order extends Model {
    static associate(models) {
      Order.belongsTo(models.User, {
        foreignKey: "buyerId",
        as: "buyer",
        onDelete: "cascade",
      });

      Order.belongsTo(models.User, {
        foreignKey: "sellerId",
        as: "seller",
        onDelete: "cascade",
      });

      Order.belongsTo(models.Card, {
        foreignKey: "cardId",
        as: "card",
        onDelete: "cascade",
      });
    }
  }

  Order.init(
    {
      status: {
        type: DataTypes.ENUM("pending", "completed", "cancelled"),
        allowNull: false,
        defaultValue: "pending",
      },
    },
    {
      sequelize,
      modelName: "Order",
    },
  );

  return Order;
};
