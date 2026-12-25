const express = require("express");
const router = express.Router();
const Coupon = require("../models/Coupon.js");

// Getting All Coupons (Read - All)
router.get("/", async (req, res) => {
  try {
    const coupons = await Coupon.find();

    res.status(200).json(coupons);
  } catch (error) {
    res.status(500).json({ error: "Server error." });
    throw error;
  }
});

// Creating a New Coupon (Post)
router.post("/", async (req, res) => {
  try {
    const { code } = req.body;

    const exisitingCode = await Coupon.findOne({ code: code });

    if (exisitingCode) {
      return res
        .status(400)
        .json({ error: "Coupon has already been created." });
    }

    const newCoupon = new Coupon(req.body);
    await newCoupon.save();

    res.status(201).json(newCoupon);
  } catch (error) {
    res.status(500).json({ error: "Server error." });
    throw error;
  }
});

// Getting One Coupon by Coupon ID (Read - One)
router.get("/:couponId", async (req, res) => {
  try {
    const { couponId } = req.params;
    const relevantCoupon = await Coupon.findById(couponId);

    if (!relevantCoupon) {
      return res.status(404).json({ error: "Coupon not found." });
    }

    res.status(200).json(relevantCoupon);
  } catch (error) {
    res.status(500).json({ error: "Server error." });
    throw error;
  }
});

// Getting One Coupon by Coupon Code (Read - One)
router.get("/code/:couponCode", async (req, res) => {
  try {
    const couponCode = req.params.couponCode;
    const relevantCoupon = await Coupon.findOne({ code: couponCode });

    if (!relevantCoupon) {
      return res.status(404).json({ error: "Coupon not found." });
    }

    res.status(200).json(relevantCoupon);
  } catch (error) {
    res.status(500).json({ error: "Server error." });
    throw error;
  }
});

// Updating  Coupon (Put: Update)
router.put("/:couponId", async (req, res) => {
  try {
    const { couponId } = req.params;
    const updates = req.body;

    const existingCoupon = await Coupon.findById(couponId);

    if (!existingCoupon) {
      return res.status(404).json({ error: "Could not find coupon" });
    }

    const updatedCoupon = await Coupon.findByIdAndUpdate(couponId, updates, {
      new: true,
    });

    res.status(200).json(updatedCoupon);
  } catch (error) {
    res.status(500).json({ error: "Server error." });
    throw error;
  }
});

// Deleting  Coupon (Delete)
router.delete("/:couponId", async (req, res) => {
  try {
    const { couponId } = req.params;

    const deletedCoupon = await Coupon.findByIdAndDelete(couponId);

    if (!deletedCoupon) {
      return res.status(404).json({ error: "Coupon not found." });
    }

    res.status(200).json({ message: "Coupon has been deleted successfully." });
  } catch (error) {
    res.status(500).json({ error: "Server error." });
    throw error;
  }
});

module.exports = router;
