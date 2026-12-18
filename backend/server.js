
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let rooms = [];
let nextId = 1;

app.get("/", (req, res) => {
    res.send("Hotel Room Booking Management System");
});

// POST - Add room
app.post("/api/rooms", (req, res) => {
    const room = {
        _id: nextId++,
        ...req.body
    };

    rooms.push(room);

    res.status(201).json({
        message: "Room added successfully",
        room: room
    });
});

// GET - All rooms
app.get("/api/rooms", (req, res) => {
    res.json(rooms);
});

// GET - Room by ID
app.get("/api/rooms/:id", (req, res) => {
    const room = rooms.find(r => r._id == req.params.id);

    if (!room) {
        return res.status(404).json({
            message: "Room not found"
        });
    }

    res.json(room);
});

// PUT - Update room
app.put("/api/rooms/:id", (req, res) => {
    const room = rooms.find(r => r._id == req.params.id);

    if (!room) {
        return res.status(404).json({
            message: "Room not found"
        });
    }

    Object.assign(room, req.body);

    res.json({
        message: "Room updated successfully",
        room: room
    });
});

// DELETE - Delete room
app.delete("/api/rooms/:id", (req, res) => {
    const index = rooms.findIndex(r => r._id == req.params.id);

    if (index === -1) {
        return res.status(404).json({
            message: "Room not found"
        });
    }

    rooms.splice(index, 1);

    res.json({
        message: "Room deleted successfully"
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
