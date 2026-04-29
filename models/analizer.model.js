const mongoose = require("mongoose");

const analysisSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
    },

    result: {
      type: String,
      required: true, // Example: O(n), O(n^2)
    },

    loopsDetected: {
      type: Number,
      default: 0,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // link with your User model
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Analysis", analysisSchema);