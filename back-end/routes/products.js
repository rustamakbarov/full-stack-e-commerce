const express = require("express");
const router = express.Router();

// Getting All Products (Read - All)

router.get("/", async (req, res) => {
  res.send("Products have been goten");
});

module.exports = router;
