const bcrypt = require("bcrypt");
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      User.hasMany(models.Card, {
        foreignKey: "userId",
        as: "cards",
        onDelete: "cascade",
      });

      User.hasMany(models.Order, {
        foreignKey: "buyerId",
        as: "buyerOrders",
        onDelete: "cascade",
      });

      User.hasMany(models.Order, {
        foreignKey: "sellerId",
        as: "sellerOrders",
        onDelete: "cascade",
      });

      User.hasMany(models.Cart, {
        foreignKey: "userId",
        as: "cartItems",
        onDelete: "cascade",
      });
    }
  }

  User.init(
    {
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true,
        },
      },

      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      city: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "User",
    },
  );

  User.beforeCreate(async (user, options) => {
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(user.password, salt);
  });

  User.prototype.checkPassword = async function (password) {
    return await bcrypt.compare(password, this.password);
  };

  return User;
};
