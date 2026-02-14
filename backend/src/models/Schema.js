const mongoose = require("mongoose");

const SchemeSchema = new mongoose.Schema({
  name: String,
  description: String,
  state: String,
  eligibility: {
    landMax: Number,
    category: String
  }
});

SchemeSchema.index({ name: "text", description: "text" });

module.exports = mongoose.model("Scheme", SchemeSchema);

