const { Order, Card } = require("../models");

exports.createOrder = async (req, res) => {
  const { cardId } = req.body;
  const { userId } = req.user;
  const card = await Card.findByPk(cardId);
  if (!card) {
    return res.status(404).json({ error: "Карточка не найдена" });
  }

  const newOrder = await Order.create({
    buyerId: userId,
    sellerId: card.userId,
    cardId,
  });

  await card.update({ isSold: true });

  res.status(201).json(newOrder);
};
