const express = require("express");
const router = express.Router();

// Getting All Categories (Read - All)

router.get("/", async (req, res) => {
  res.send("Categories have been goten");
});

module.exports = router;
