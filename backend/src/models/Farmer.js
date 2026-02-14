const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const FarmerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  state: String,
  district: String,
  landSize: Number,
  cropType: String,
  language: { type: String, default: "en" }
}, { timestamps: true });

/* Hash password before saving */
FarmerSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

/* Compare password */
FarmerSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("Farmer", FarmerSchema);
