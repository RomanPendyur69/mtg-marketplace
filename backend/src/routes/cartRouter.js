const express = require("express");
const {
  addToCart,
  getCart,
  removeFromCart,
  checkoutCart,
} = require("../controllers/cartController");
const { authenticate } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authenticate, addToCart);
router.get("/", authenticate, getCart);
router.delete("/:id", authenticate, removeFromCart);
router.post("/checkout", authenticate, checkoutCart);

module.exports = router;
