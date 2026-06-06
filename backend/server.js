console.log("1. File Started");

const express = require("express");
const cors = require("cors");
const sequelize = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const User = require("./models/User");
const Store = require("./models/Store");
const Rating = require("./models/Rating");
const authMiddleware = require("./middleware/authMiddleware");
const adminRoutes = require("./routes/adminRoutes");
const ratingRoutes = require("./routes/ratingRoutes");
const storeRoutes = require("./routes/storeRoutes");
const storeOwnerRoutes = require("./routes/storeOwnerRoutes");
require("dotenv").config();

console.log("DB_NAME =", process.env.DB_NAME);
console.log("DB_USER =", process.env.DB_USER);
console.log("PORT =", process.env.PORT);

console.log("2. Packages Loaded");

const app = express();

app.use(express.json());
app.use(cors());
app.use("/api/ratings", ratingRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/stores", storeRoutes);
app.use("/api/owner", storeOwnerRoutes);

app.get("/", (req, res) => {
  res.send("Store Rating API Running");
});

app.get(
  "/api/test",
  authMiddleware,
  (req, res) => {
    res.json({
      message: "Protected Route",
      user: req.user,
    });
  }
);
console.log("3. Before DB Connection");
// Store Owner -> Stores

User.hasMany(Store, {
  foreignKey: "ownerId",
});

Store.belongsTo(User, {
  foreignKey: "ownerId",
});

// User -> Ratings

User.hasMany(Rating, {
  foreignKey: "userId",
});

Rating.belongsTo(User, {
  foreignKey: "userId",
});

// Store -> Ratings

Store.hasMany(Rating, {
  foreignKey: "storeId",
});

Rating.belongsTo(Store, {
  foreignKey: "storeId",
});

sequelize
  .sync({ alter: true })
  .then(() => {
    console.log("Database Synced");
  })
  .catch((err) => {
    console.log(err);
  });
console.log("4. Before Listen");

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});