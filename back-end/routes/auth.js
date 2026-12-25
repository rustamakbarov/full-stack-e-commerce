const express = require("express");
const bcrypt = require("bcryptjs");
const router = express.Router();
const User = require("../models/User.js");

function generateRandomAvatar() {
  // https://i.pravatar.cc/300
  const randomAvatar = Math.floor(Math.random() * 71);
  return `https://i.pravatar.cc/300?img=${randomAvatar}`;
}

//Registiration a new User (Create - Register)
router.post("/register", async (req, res) => {
  try {
    const { username, email, password, avatar } = req.body;

    const exisitedUser = await User.findOne({ email });

    if (exisitedUser) {
      return res
        .status(400)
        .json({ error: "Email address is already registered." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await new User({
      username,
      email,
      password: hashedPassword,
      avatar: generateRandomAvatar(),
    });

    await newUser.save();

    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ error: "Server error." });
    throw error;
  }
});

// Logging in a New User (Log in)
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const exisitedUser = await User.findOne({ email });

    if (!exisitedUser) {
      return res
        .status(400)
        .json({ error: "Email address or password is not valide." });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      exisitedUser.password,
    );

    if (!isPasswordValid) {
      return res
        .status(400)
        .json({ error: "Email address or password is not valide ." });
    }

    res.status(200).json({
      id: exisitedUser._id,
      email: exisitedUser.email,
      username: exisitedUser.username,
      role: exisitedUser.role,
      avatar: exisitedUser.avatar,
    });
  } catch (error) {
    res.status(500).json({ error: "Server error." });
    throw error;
  }
});

module.exports = router;
