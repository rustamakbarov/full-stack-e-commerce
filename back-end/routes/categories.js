const express = require("express");
const router = express.Router();
const Category = require("../models/Category.js");

// Getting All Categories (Read - All)
router.get("/", async (req, res) => {
  try {
    const categories = await Category.find();

    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ error: "Server error." });
    throw error;
  }
});

// Creating a New Category (Post)
router.post("/", async (req, res) => {
  try {
    const { name, img } = req.body;

    const newCategory = new Category({ name, img });
    await newCategory.save();

    res.status(201).json(newCategory);
  } catch (error) {
    res.status(500).json({ error: "Server error." });
    throw error;
  }
});

// Getting One Category (Read - One)
router.get("/:categoryId", async (req, res) => {
  try {
    const { categoryId } = req.params;
    const relevantCategory = await Category.findById(categoryId);

    if (!relevantCategory) {
      return res.status(404).json({ error: "Category not found." });
    }

    res.status(200).json(relevantCategory);
  } catch (error) {
    res.status(500).json({ error: "Server error." });
    throw error;
  }
});

// Updating  Category (Put: Update)
router.put("/:categoryId", async (req, res) => {
  try {
    const { categoryId } = req.params;
    const updates = req.body;

    const existingCategory = await Category.findById(categoryId);

    if (!existingCategory) {
      return res.status(404).json({ error: "Could not find category" });
    }

    const updatedCategory = await Category.findByIdAndUpdate(
      categoryId,
      updates,
      { new: true },
    );

    res.status(200).json(updatedCategory);
  } catch (error) {
    res.status(500).json({ error: "Server error." });
    throw error;
  }
});

// Deleting  Category (Delete)
router.delete("/:categoryId", async (req, res) => {
  try {
    const { categoryId } = req.params;

    const deletedCategory = await Category.findByIdAndDelete(categoryId);

    if (!deletedCategory) {
      return res.status(404).json({ error: "Category not found." });
    }

    res
      .status(200)
      .json({ message: "Category has been deleted successfully." });
  } catch (error) {
    res.status(500).json({ error: "Server error." });
    throw error;
  }
});

module.exports = router;
