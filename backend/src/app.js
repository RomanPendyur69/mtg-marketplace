const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config({ path: "./db/.env" });
const authRouter = require("./routes/authRouter");
const cardRouter = require("./routes/cardRouter");
const orderRouter = require("./routes/orderRouter");
const cartRouter = require("./routes/cartRouter");
const app = express();

app.use(morgan("dev"));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/uploads", express.static("uploads"));
app.use("/api/auth", authRouter);
app.use("/api/cards", cardRouter);
app.use("/api/orders", orderRouter);
app.use("/api/cart", cartRouter);

app.use("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Backend is running" });
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message || "Something went wrong!" });
});

module.exports = app;
