const { verifyToken } = require("../utils/token");

exports.authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "Токен не найден" });
  }

  const token = authHeader.split(" ")[1];

  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(401).json({ error: "Неверный токен" });
  }

  req.user = decoded;

  next();
};
