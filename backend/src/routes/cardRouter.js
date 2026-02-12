const express = require("express");
const {
  createCard,
  getCards,
  deleteCard,
} = require("../controllers/cardController");
const { upload } = require("../config/upload");
const router = express.Router();

router.post("/", upload.single("image"), createCard);
router.get("/", getCards);
router.delete("/:id", deleteCard);

module.exports = router;
