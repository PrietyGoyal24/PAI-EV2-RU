const mongoose = require("mongoose");

const favoriteSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  mealId: {
    type: String,
    required: true
  },
  mealName: {
    type: String,
    required: true
  },
  mealThumb: {
    type: String,
    required: true
  },
  category: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model("Favorite", favoriteSchema);