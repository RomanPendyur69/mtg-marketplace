const express = require("express");
const {
  createOrder,
  getUserOrders,
} = require("../controllers/orderController");
const { authenticate } = require("../middlewares/authMiddleware");
const router = express.Router();

router.post("/", authenticate, createOrder);
router.get("/my", authenticate, getUserOrders);

module.exports = router;
