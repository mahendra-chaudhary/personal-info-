const mongoose = require("mongoose");

const educationSchema = new mongoose.Schema({
  degree: String,
  institute: String,
  year: String,
});

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    phone: String,
    address: String,
    dob: Date,
    skills: [String],
    education: [educationSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("user", userSchema);
