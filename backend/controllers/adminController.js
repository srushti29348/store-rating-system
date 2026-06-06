const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Store = require("../models/Store");
const Rating = require("../models/Rating");

// ======================
// DASHBOARD
// ======================
exports.getDashboard = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();

    res.status(200).json({
      totalUsers,
      totalStores,
      totalRatings,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// ======================
// ADD USER (WITH VALIDATION)
// ======================
exports.addUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;

    // EMAIL VALIDATION
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    // NAME VALIDATION
    if (!name || name.length < 20 || name.length > 60) {
      return res.status(400).json({
        message: "Name must be between 20 and 60 characters",
      });
    }

    // ADDRESS VALIDATION
    if (!address || address.length > 400) {
      return res.status(400).json({
        message: "Address must be less than 400 characters",
      });
    }

    // PASSWORD VALIDATION
    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/;
    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        message:
          "Password must be 8–16 chars, include 1 uppercase and 1 special character",
      });
    }

    // CHECK EXISTING USER
    const existingUser = await User.findOne({ where: { email } });

    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      address,
      role,
    });

    res.status(201).json({
      message: "User created successfully",
      user,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// ======================
// ADD STORE
// ======================
exports.addStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;

    if (!name || name.length < 3) {
      return res.status(400).json({
        message: "Store name must be at least 3 characters",
      });
    }

    const store = await Store.create({
      name,
      email,
      address,
      ownerId,
    });

    res.status(201).json({
      message: "Store created successfully",
      store,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// ======================
// GET USERS
// ======================
exports.getUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: ["id", "name", "email", "address", "role"],
    });

    res.status(200).json(users);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// ======================
// GET STORES
// ======================
exports.getStores = async (req, res) => {
  try {
    const stores = await Store.findAll();
    res.status(200).json(stores);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};