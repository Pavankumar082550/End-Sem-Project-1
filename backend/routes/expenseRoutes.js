
const express = require("express");
const router = express.Router();

const Expense = require("../models/Expense");
const protect = require("../middleware/authMiddleware");

// ADD EXPENSE OR INCOME
router.post("/", protect, async (req, res) => {
    try {
        const { title, amount, category, type } = req.body;

        if (!title || amount === undefined || !category ||
            !["income", "expense"].includes(type)) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid transaction details"
            });
        }

        const transaction = await Expense.create({
            title,
            amount,
            category,
            type,
            userId: req.userId
        });

        res.status(201).json({
            success: true,
            data: transaction
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to add transaction"
        });
    }
});

// GET USER TRANSACTIONS
router.get("/", protect, async (req, res) => {
    try {
        const transactions = await Expense.find({
            userId: req.userId
        }).sort({ date: -1 });

        res.json({
            success: true,
            data: transactions
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch transactions"
        });
    }
});

// DELETE USER TRANSACTION
router.delete("/:id", protect, async (req, res) => {
    try {
        const transaction = await Expense.findOneAndDelete({
            _id: req.params.id,
            userId: req.userId
        });

        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: "Transaction not found"
            });
        }

        res.json({
            success: true,
            message: "Transaction deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid transaction ID"
        });
    }
});

module.exports = router;
