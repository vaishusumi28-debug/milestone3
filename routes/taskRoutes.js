const express = require("express");
const router = express.Router();

const {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskStats
} = require("../controllers/task controller");

// Task Statistics
router.get("/stats", getTaskStats);

// Create Task
router.post("/", createTask);

// Get All Tasks
router.get("/", getAllTasks);

// Get Single Task
router.get("/:id", getTaskById);

// Update Task
router.patch("/:id", updateTask);

// Delete Task
router.delete("/:id", deleteTask);

module.exports = router;