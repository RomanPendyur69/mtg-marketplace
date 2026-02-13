const express = require("express");
const {
  createCard,
  getCards,
  deleteCard,
} = require("../controllers/cardController");
const upload = require("../config/upload");
const { authenticate } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authenticate, upload.single("image"), createCard);
router.get("/", getCards);
router.delete("/:id", authenticate, deleteCard);

module.exports = router;
