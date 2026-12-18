
const express = require("express");
const router = express.Router();

const Room = require("../models/Room");

// Add a new room
router.post("/", async (req, res) => {
    try {
        const room = new Room(req.body);
        await room.save();

        res.status(201).json({
            message: "Room added successfully",
            room: room
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get all rooms
router.get("/", async (req, res) => {
    try {
        const rooms = await Room.find();
        res.json(rooms);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get room by ID
router.get("/:id", async (req, res) => {
    try {
        const room = await Room.findById(req.params.id);

        if (!room) {
            return res.status(404).json({ message: "Room not found" });
        }

        res.json(room);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update room
router.put("/:id", async (req, res) => {
    try {
        const room = await Room.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!room) {
            return res.status(404).json({ message: "Room not found" });
        }

        res.json({
            message: "Room updated successfully",
            room: room
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete room
router.delete("/:id", async (req, res) => {
    try {
        const room = await Room.findByIdAndDelete(req.params.id);

        if (!room) {
            return res.status(404).json({ message: "Room not found" });
        }

        res.json({ message: "Room deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
