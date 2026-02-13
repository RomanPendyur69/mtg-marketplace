const { Cart, Card, User } = require("../models");

exports.addToCart = async (req, res) => {
  try {
    const { cardId } = req.body;
    const userId = req.user.userId;
    const card = await Card.findByPk(cardId);
    if (!card) {
      return res.status(404).json({ error: "Карточка не найдена" });
    }

    if (card.isSold) {
      return res.status(400).json({ error: "Карточка уже продана" });
    }

    if (card.userId === userId) {
      return res
        .status(400)
        .json({ error: "Нельзя добавить свою карточку в корзину" });
    }

    const [cartItem, created] = await Cart.findOrCreate({
      where: { userId, cardId },
      defaults: { quantity: 1 },
    });

    if (!created) {
      cartItem.quantity += 1;
      await cartItem.save();
    }

    res.status(201).json({
      message: "Карточка добавлена в корзину",
      cartItem,
    });
  } catch (error) {
    console.error("Ошибка при добавлении в корзину:", error);
    res.status(500).json({ error: "Ошибка при добавлении в корзину" });
  }
};

exports.getCart = async (req, res) => {
  try {
    const userId = req.user.userId;
    const cartItems = await Cart.findAll({
      where: { userId },
      include: [
        {
          model: Card,
          as: "card",
          include: [{ model: User, as: "user" }],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    const total = cartItems.reduce((sum, item) => {
      return sum + parseFloat(item.card.price) * item.quantity;
    }, 0);

    res.json({
      items: cartItems,
      total: total.toFixed(2),
      count: cartItems.length,
    });
  } catch (error) {
    console.error("Ошибка при получении корзины:", error);
    res.status(500).json({ error: "Ошибка при получении корзины" });
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const cartItem = await Cart.findOne({
      where: { id, userId },
    });

    if (!cartItem) {
      return res.status(404).json({ error: "Элемент корзины не найден" });
    }

    await cartItem.destroy();

    res.json({ message: "Карточка удалена из корзины" });
  } catch (error) {
    console.error("Ошибка при удалении из корзины:", error);
    res.status(500).json({ error: "Ошибка при удалении из корзины" });
  }
};

exports.checkoutCart = async (req, res) => {
  try {
    const userId = req.user.userId;

    const cartItems = await Cart.findAll({
      where: { userId },
      include: [{ model: Card, as: "card" }],
    });

    if (cartItems.length === 0) {
      return res.status(400).json({ error: "Корзина пуста" });
    }

    const orders = [];

    for (const cartItem of cartItems) {
      const card = cartItem.card;

      if (card.isSold) {
        continue;
      }

      const order = await require("../models").Order.create({
        buyerId: userId,
        sellerId: card.userId,
        cardId: card.id,
      });

      await card.update({ isSold: true });

      orders.push(order);
    }

    await Cart.destroy({ where: { userId } });

    res.status(201).json({
      message: "Заказ оформлен успешно",
      ordersCount: orders.length,
      orders,
    });
  } catch (error) {
    console.error("Ошибка при оформлении заказа:", error);
    res.status(500).json({ error: "Ошибка при оформлении заказа" });
  }
};
