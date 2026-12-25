const express = require("express");
const router = express.Router();
const Product = require("../models/Product.js");

// Getting All Products (Read - All)
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: "Server error." });
    throw error;
  }
});

// Getting One Product (Read - One)
router.get("/:productId", async (req, res) => {
  try {
    const { productId } = req.params;
    const relevantProduct = await Product.findById(productId);

    if (!relevantProduct) {
      return res.status(404).json({ error: "Product not found." });
    }

    res.status(200).json(relevantProduct);
  } catch (error) {
    res.status(500).json({ error: "Server error." });
    throw error;
  }
});

// Creating a New Product (Post)
router.post("/", async (req, res) => {
  try {
    const product = req.body;

    const newProduct = new Product(product);
    await newProduct.save();

    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ error: "Server error." });
    throw error;
  }
});

// Updating  Product (Put: Update)
router.put("/:productId", async (req, res) => {
  try {
    const { productId } = req.params;
    const updates = req.body;

    const existingProduct = await Product.findById(productId);

    if (!existingProduct) {
      return res.status(404).json({ error: "Could not find product" });
    }

    const updatedProduct = await Product.findByIdAndUpdate(productId, updates, {
      new: true,
    });

    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({ error: "Server error." });
    throw error;
  }
});

// Deleting  Product (Delete)
router.delete("/:productId", async (req, res) => {
  try {
    const { productId } = req.params;

    const deletedProduct = await Product.findByIdAndDelete(productId);

    if (!deletedProduct) {
      return res.status(404).json({ error: "Product not found." });
    }

    res.status(200).json({ message: "Product has been deleted successfully." });
  } catch (error) {
    res.status(500).json({ error: "Server error." });
    throw error;
  }
});

module.exports = router;
