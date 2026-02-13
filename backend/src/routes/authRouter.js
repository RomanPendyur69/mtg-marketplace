const express = require("express");
const {
  register,
  login,
  logout,
  getProfile,
} = require("../controllers/authController");
const { authenticate } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/logout", logout);
router.get("/me", authenticate, getProfile);

module.exports = router;
