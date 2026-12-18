
const express = require("express");
const router = express.Router();

const Booking = require("../models/Booking");

// POST - Create Booking
router.post("/", async (req, res) => {
    try {
        const booking = new Booking(req.body);

        if (booking.checkOutDate <= booking.checkInDate) {
            return res.status(400).json({
                message: "Check-out date must be after check-in date"
            });
        }

        await booking.save();

        res.status(201).json({
            message: "Booking created successfully",
            booking
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// GET - All Bookings
router.get("/", async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("customerId")
            .populate("roomId");

        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET - Booking By ID
router.get("/:id", async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate("customerId")
            .populate("roomId");

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        res.json(booking);
    } catch (error) {
        res.status(400).json({ message: "Invalid booking ID" });
    }
});

// GET - Bookings By Customer ID
router.get("/customer/:customerId", async (req, res) => {
    try {
        const bookings = await Booking.find({
            customerId: req.params.customerId
        }).populate("roomId");

        res.json(bookings);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// PUT - Cancel Booking
router.put("/:id/cancel", async (req, res) => {
    try {
        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { bookingStatus: "Cancelled" },
            { new: true }
        );

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        res.json({
            message: "Booking cancelled successfully",
            booking
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
