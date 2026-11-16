const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Hello Express");
});

app.listen(5000, () => {
  console.log(`Sunucu ${5000} portunda calisiyor...`);
});
