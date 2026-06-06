const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { isAdmin } = require("../middleware/roleMiddleware");

const {
  getDashboard,
  addUser,
  addStore,
  getUsers,
  getStores,
} = require("../controllers/adminController");

// Dashboard
router.get(
  "/dashboard",
  authMiddleware,
  isAdmin,
  getDashboard
);

// Add User
router.post(
  "/users",
  authMiddleware,
  isAdmin,
  addUser
);

// Get All Users
router.get(
  "/users",
  authMiddleware,
  isAdmin,
  getUsers
);

// Add Store
router.post(
  "/stores",
  authMiddleware,
  isAdmin,
  addStore
);

// Get All Stores
router.get(
  "/stores",
  authMiddleware,
  isAdmin,
  getStores
);

module.exports = router;