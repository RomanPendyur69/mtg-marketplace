const { Card, User } = require("../models");
const { Op } = require("sequelize");

exports.createCard = async (req, res) => {
  const { name, condition, price, city } = req.body;
  const userId = req.user.userId;

  if (!req.file) {
    return res.status(400).json({ error: "Изображение обязательно" });
  }

  const newCard = await Card.create({
    name,
    image: `/uploads/cards/${req.file.filename}`,
    condition,
    price,
    city,
    userId,
  });

  res.status(201).json(newCard);
};

exports.getCards = async (req, res) => {
  const { name, city } = req.query;

  const where = {};
  if (name) {
    where.name = { [Op.iLike]: `%${name}%` };
  }
  if (city) {
    where.city = city;
  }

  const cards = await Card.findAll({
    where,
    include: [
      {
        model: User,
        as: "user",
        attributes: ["id", "name", "city"],
      },
    ],
  });

  res.json(cards);
};

exports.deleteCard = async (req, res) => {
  const { id } = req.params;

  const card = await Card.findByPk(id);

  if (!card) {
    return res.status(404).json({ error: "Карточка не найдена" });
  }

  await card.destroy();
  res.sendStatus(204);
};
