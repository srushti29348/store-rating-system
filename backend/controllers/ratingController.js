const Rating = require("../models/Rating");

exports.submitRating = async (req, res) => {
  try {
    const { storeId, rating } = req.body;

    const existingRating = await Rating.findOne({
      where: {
        userId: req.user.id,
        storeId,
      },
    });

    if (existingRating) {
      return res.status(400).json({
        message: "Rating already submitted. Use update rating.",
      });
    }

    const newRating = await Rating.create({
      rating,
      userId: req.user.id,
      storeId,
    });

    res.status(201).json({
      message: "Rating submitted successfully",
      newRating,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

exports.updateRating = async (req, res) => {
  try {
    const { rating } = req.body;

    const existingRating = await Rating.findByPk(req.params.id);

    if (!existingRating) {
      return res.status(404).json({
        message: "Rating not found",
      });
    }

    existingRating.rating = rating;

    await existingRating.save();

    res.status(200).json({
      message: "Rating updated successfully",
      existingRating,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};