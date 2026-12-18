
const express = require("express");
const router = express.Router();

const Customer = require("../models/Customer");

// POST - Register Customer
router.post("/", async (req, res) => {
    try {
        const customer = new Customer(req.body);
        await customer.save();

        res.status(201).json({
            message: "Customer registered successfully",
            customer
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// GET - All Customers
router.get("/", async (req, res) => {
    try {
        const customers = await Customer.find();
        res.json(customers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET - Customer By ID
router.get("/:id", async (req, res) => {
    try {
        const customer = await Customer.findById(req.params.id);

        if (!customer) {
            return res.status(404).json({ message: "Customer not found" });
        }

        res.json(customer);
    } catch (error) {
        res.status(400).json({ message: "Invalid customer ID" });
    }
});

// PUT - Update Customer
router.put("/:id", async (req, res) => {
    try {
        const customer = await Customer.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!customer) {
            return res.status(404).json({ message: "Customer not found" });
        }

        res.json({
            message: "Customer updated successfully",
            customer
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE - Delete Customer
router.delete("/:id", async (req, res) => {
    try {
        const customer = await Customer.findByIdAndDelete(req.params.id);

        if (!customer) {
            return res.status(404).json({ message: "Customer not found" });
        }

        res.json({ message: "Customer deleted successfully" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
