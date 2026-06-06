const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { isStoreOwner } = require("../middleware/roleMiddleware");

const {
  getOwnerDashboard,
} = require("../controllers/storeOwnerController");

router.get(
  "/dashboard",
  authMiddleware,
  isStoreOwner,
  getOwnerDashboard
);

module.exports = router;