const Task = require("../models/taskModel");

// CREATE TASK
exports.createTask = async (req, res, next) => {
    try {
        const task = await Task.create(req.body);

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// GET ALL TASKS
exports.getAllTasks = async (req, res, next) => {
    try {
        const { status, priority, search, sort } = req.query;

        let filter = {};

        if (status) filter.status = status;
        if (priority) filter.priority = priority;

        if (search) {
            filter.title = {
                $regex: search,
                $options: "i"
            };
        }

        let sortOption = { createdAt: -1 };

        if (sort === "oldest") sortOption = { createdAt: 1 };
        if (sort === "latest") sortOption = { createdAt: -1 };
        if (sort === "dueDate") sortOption = { dueDate: 1 };

        const tasks = await Task.find(filter).sort(sortOption);

        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });
    } catch (error) {
        next(error);
    }
};

// GET SINGLE TASK
exports.getTaskById = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// UPDATE TASK
exports.updateTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// DELETE TASK
exports.deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

// TASK STATISTICS
exports.getTaskStats = async (req, res, next) => {
    try {
        const total = await Task.countDocuments();
        const pending = await Task.countDocuments({ status: "Pending" });
        const inProgress = await Task.countDocuments({ status: "In Progress" });
        const completed = await Task.countDocuments({ status: "Completed" });

        res.status(200).json({
            success: true,
            data: {
                total,
                pending,
                inProgress,
                completed
            }
        });
    } catch (error) {
        next(error);
    }
};