const Store = require("../models/Store");
const Rating = require("../models/Rating");

exports.getAllStores = async (req, res) => {
  try {

    const stores = await Store.findAll({
      include: [
        {
          model: Rating,
          attributes: ["rating"],
        },
      ],
    });

    const result = stores.map((store) => {

      const ratings = store.Ratings;

      const averageRating =
        ratings.length > 0
          ? ratings.reduce(
              (sum, r) => sum + r.rating,
              0
            ) / ratings.length
          : 0;

      return {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        averageRating,
      };
    });

    res.status(200).json(result);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};