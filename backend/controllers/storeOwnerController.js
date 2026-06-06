const Store = require("../models/Store");
const Rating = require("../models/Rating");
const User = require("../models/User");


exports.getOwnerDashboard = async (req, res) => {
  try {
    const ownerId = req.user.id;

  const store = await Store.findOne({
  where: { ownerId },
  include: [
    {
      model: Rating,
      include: [
        {
          model: User,
          attributes: ["id", "name", "email"],
        },
      ],
    },
  ],
});

    if (!store) {
      return res.status(404).json({
        message: "Store not found",
      });
    }

    const ratings = store.Ratings;

    const averageRating =
      ratings.length > 0
        ? ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length
        : 0;

    res.status(200).json({
      store: {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        averageRating,
        ratings,
      },
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};