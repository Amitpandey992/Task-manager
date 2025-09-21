import { Task } from "../models/task.model.js";

export class TaskController {
    static async getAllTasks(req, res) {
        try {
            const tasks = await Task.find({ createdBy: req.user._id })
                .populate("assignedTo", "username email")
                .sort({ createdAt: -1 });

            res.json({
                tasks,
            });
        } catch (error) {
            res.status(500).json({
                message: "Server error",
                error: error.message,
            });
        }
    }

    static async getTaskById(req, res) {
        try {
            const task = await Task.findOne({
                _id: req.params.id,
                createdBy: req.user._id,
            }).populate("assignedTo", "username email");

            if (!task) {
                return res.status(404).json({ message: "Task not found" });
            }

            res.json(task);
        } catch (error) {
            res.status(500).json({
                message: "Server error",
                error: error.message,
            });
        }
    }

    static async createTask(req, res) {
        try {
            const { title, description, dueDate, priority, assignedTo } =
                req.body;

            const task = new Task({
                title,
                description,
                dueDate,
                priority: priority || "medium",
                createdBy: req.user._id,
                assignedTo: assignedTo || req.user._id,
            });

            await task.save();
            await task.populate("assignedTo", "username email");

            res.status(201).json(task);
        } catch (error) {
            res.status(500).json({
                message: "Server error",
                error: error.message,
            });
        }
    }

    static async updateTask(req, res) {
        try {
            const {
                title,
                description,
                dueDate,
                status,
                priority,
                assignedTo,
            } = req.body;

            const task = await Task.findOneAndUpdate(
                { _id: req.params.id, createdBy: req.user._id },
                { title, description, dueDate, status, priority, assignedTo },
                { new: true }
            ).populate("assignedTo", "username email");

            if (!task) {
                return res.status(404).json({ message: "Task not found" });
            }

            res.json(task);
        } catch (error) {
            res.status(500).json({
                message: "Server error",
                error: error.message,
            });
        }
    }

    static async deleteTask(req, res) {
        try {
            const task = await Task.findOneAndDelete({
                _id: req.params.id,
                createdBy: req.user._id,
            });

            if (!task) {
                return res.status(404).json({ message: "Task not found" });
            }

            res.json({ message: "Task deleted successfully" });
        } catch (error) {
            res.status(500).json({
                message: "Server error",
                error: error.message,
            });
        }
    }

    static async updateTaskStatus(req, res) {
        try {
            const { status } = req.body;

            const task = await Task.findOneAndUpdate(
                { _id: req.params.id, createdBy: req.user._id },
                { status },
                { new: true }
            ).populate("assignedTo", "username email");

            if (!task) {
                return res.status(404).json({ message: "Task not found" });
            }

            res.json(task);
        } catch (error) {
            res.status(500).json({
                message: "Server error",
                error: error.message,
            });
        }
    }

    static async updateTaskPriority(req, res) {
        try {
            const { priority } = req.body;

            const task = await Task.findOneAndUpdate(
                { _id: req.params.id, createdBy: req.user._id },
                { priority },
                { new: true }
            ).populate("assignedTo", "username email");

            if (!task) {
                return res.status(404).json({ message: "Task not found" });
            }

            res.json(task);
        } catch (error) {
            res.status(500).json({
                message: "Server error",
                error: error.message,
            });
        }
    }
}
