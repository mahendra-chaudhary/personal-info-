const express = require("express");
const User = require("../models/user");
const router = express.Router();

// Create / Update profile (upsert)
router.post("/profile", async (req, res) => {
  try {
    const data = req.body;

    // only one profile -> use fixed id or findOne
    let user = await User.findOne();
    if (!user) {
      user = new User(data);
    } else {
      Object.assign(user, data);
    }

    await user.save();
    res.json({ success: true, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

// Get profile
router.get("/profile", async (req, res) => {
  try {
    const user = await User.findOne();
    res.json({ success: true, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

module.exports = router;
