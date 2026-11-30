const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const mainRoute = require("./routes/index.js");
const logger = require("morgan");

const port = 5000;

dotenv.config();

const connect = async () => {
  try {
    await mongoose.connect(process.env.DB_CONNECT_URI);

    console.log("DB connection is successfull...");
  } catch (error) {
    console.log("DB connection FAILED💣💥...");
    throw error;
  }
};

const app = express();

// Middlewares
app.use(express.json());
app.use(logger("dev"));

app.use("/api", mainRoute);

app.listen(port, () => {
  connect();
  console.log(`Sunucu ${port} portunda calisiyor...`);
});
