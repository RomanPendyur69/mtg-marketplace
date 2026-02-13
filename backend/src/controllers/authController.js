const { User } = require("../models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { sendRegistrationConfirmation } = require("../services/emailService");

const createToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "24h" });
};

exports.register = async (req, res) => {
  try {
    const { email, password, name, city } = req.body;

    if (!email || !password || !name || !city) {
      return res.status(400).json({ error: "Все поля обязательны" });
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res
        .status(400)
        .json({ error: "Пользователь с таким email уже существует" });
    }

    const newUser = await User.create({ email, password, name, city });
    const token = createToken(newUser.id);

    await sendRegistrationConfirmation(newUser.email, newUser.name);

    res.status(201).json({
      message: "Регистрация успешна",
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        city: newUser.city,
      },
      token,
    });
  } catch (error) {
    console.error("Ошибка при регистрации:", error);
    res.status(500).json({ error: "Ошибка при регистрации" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(400).json({ error: "Пользователь не найден" });
    }

    const isPasswordValid = await user.checkPassword(password);
    if (!isPasswordValid) {
      return res.status(400).json({ error: "Неверный пароль" });
    }

    const token = createToken(user.id);

    res.json({
      message: "Вход успешен",
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        city: user.city,
      },
      token,
    });
  } catch (error) {
    console.error("Ошибка при входе:", error);
    res.status(500).json({ error: "Ошибка при входе" });
  }
};

exports.logout = (req, res) => {
  res.json({ message: "Выход выполнен" });
};

exports.getProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    const user = await User.findByPk(userId, {
      attributes: ["id", "email", "name", "city"],
    });

    if (!user) {
      return res.status(404).json({ error: "Пользователь не найден" });
    }

    res.json(user);
  } catch (error) {
    console.error("Ошибка получения профиля:", error);
    res.status(500).json({ error: "Ошибка получения профиля" });
  }
};
