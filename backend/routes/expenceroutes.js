
const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");

// Add income or expense
router.post("/", async (req, res) => {
    try {
        const newExpense = new Expense(req.body);
        const savedExpense = await newExpense.save();

        res.status(201).json({
            success: true,
            data: savedExpense
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

// Get all transactions
router.get("/", async (req, res) => {
    try {
        const expenses = await Expense.find().sort({ date: -1 });

        res.json({
            success: true,
            data: expenses
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Delete a transaction
router.delete("/:id", async (req, res) => {
    try {
        const deleted = await Expense.findByIdAndDelete(req.params.id);

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "Transaction not found"
            });
        }

        res.json({
            success: true,
            message: "Transaction deleted"
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;
