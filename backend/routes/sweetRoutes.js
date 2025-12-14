const express = require("express");
const Sweet = require("../models/Sweet");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, async (req, res) => {
    const sweets = await Sweet.find();
    res.status(200).json(sweets);
});

const adminOnly = require("../middleware/adminMiddleware");

router.get("/search", protect, async (req, res) => {
    const { name, category, min, max } = req.query;

    let filter = {};

    if (name) {
        filter.name = { $regex: name, $options: "i" };
    }

    if (category) {
        filter.category = category;
    }

    if (min || max) {
        filter.price = {};
        if (min) filter.price.$gte = Number(min);
        if (max) filter.price.$lte = Number(max);
    }

    const sweets = await Sweet.find(filter);
    res.status(200).json(sweets);
});

router.post("/", protect, adminOnly, async (req, res) => {
    try {
        const { name, category, price, quantity } = req.body;

        if (!name || !category || price == null || quantity == null) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const sweet = await Sweet.create({
            name,
            category,
            price: Number(price),
            quantity: Number(quantity)
        });

        res.status(201).json(sweet);
    } catch (err) {
        console.error("ADD SWEET ERROR:", err.message);
        res.status(500).json({ message: "Failed to add sweet" });
    }
});

router.put("/:id", protect, adminOnly, async (req, res) => {
    const updated = await Sweet.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.status(200).json(updated);
});

router.delete("/:id", protect, adminOnly, async (req, res) => {
    await Sweet.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Sweet deleted" });
});

router.post("/:id/purchase", protect, async (req, res) => {
    const sweet = await Sweet.findById(req.params.id);

    if (!sweet || sweet.quantity === 0) {
        return res.status(400).json({ message: "Out of stock" });
    }

    sweet.quantity -= 1;
    await sweet.save();

    res.status(200).json(sweet);
});

router.post("/:id/restock", protect, adminOnly, async (req, res) => {
    const { amount } = req.body;
    const sweet = await Sweet.findById(req.params.id);

    if (!sweet) {
        return res.status(404).json({ message: "Sweet not found" });
    }

    sweet.quantity += amount;
    await sweet.save();

    res.status(200).json(sweet);
});



module.exports = router;