const { Order, Card, User } = require("../models");
const {
  sendOrderNotificationToSeller,
  sendOrderNotificationToBuyer,
} = require("../services/emailService");

exports.createOrder = async (req, res) => {
  try {
    const { cardId } = req.body;
    const userId = req.user.userId;
    const card = await Card.findByPk(cardId, {
      include: [{ model: User, as: "user" }],
    });

    if (!card) {
      return res.status(404).json({ error: "Карточка не найдена" });
    }

    if (card.isSold) {
      return res.status(400).json({ error: "Карточка уже продана" });
    }

    if (card.userId === userId) {
      return res.status(400).json({ error: "Нельзя купить свою карточку" });
    }

    const buyer = await User.findByPk(userId);

    const newOrder = await Order.create({
      buyerId: userId,
      sellerId: card.userId,
      cardId,
    });

    await card.update({ isSold: true });

    try {
      await sendOrderNotificationToSeller(
        card.user.email,
        card.user.name,
        buyer.name,
        card.name,
        card.price,
      );

      await sendOrderNotificationToBuyer(
        buyer.email,
        buyer.name,
        card.user.name,
        card.name,
        card.price,
      );
    } catch (error) {
      console.error("Ошибка отправки уведомлений:", error);
    }

    const orderWithDetails = await Order.findByPk(newOrder.id, {
      include: [
        {
          model: User,
          as: "buyer",
          attributes: ["id", "name", "email", "city"],
        },
        {
          model: User,
          as: "seller",
          attributes: ["id", "name", "email", "city"],
        },
        { model: Card, as: "card", include: [{ model: User, as: "user" }] },
      ],
    });

    res.status(201).json(orderWithDetails);
  } catch (error) {
    console.error("Ошибка при создании заказа:", error);
    res.status(500).json({ error: "Ошибка при создании заказа" });
  }
};

exports.getUserOrders = async (req, res) => {
  try {
    const userId = req.user.userId;
    const orders = await Order.findAll({
      where: {
        [Op.or]: [{ buyerId: userId }, { sellerId: userId }],
      },
      include: [
        {
          model: User,
          as: "buyer",
          attributes: ["id", "name", "email", "city"],
        },
        {
          model: User,
          as: "seller",
          attributes: ["id", "name", "email", "city"],
        },
        { model: Card, as: "card", include: [{ model: User, as: "user" }] },
      ],
      order: [["createdAt", "DESC"]],
    });

    res.json(orders);
  } catch (error) {
    console.error("Ошибка при получении заказов:", error);
    res.status(500).json({ error: "Ошибка при получении заказов" });
  }
};
