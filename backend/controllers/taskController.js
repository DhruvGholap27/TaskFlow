
const Task = require("../models/Task");

// CREATE TASK
const createTask = async (req, res) => {
    try {
        const {
            title,
            description,
            priority,
            status,
            deadline
        } = req.body;

        if (!title || !deadline) {
            return res.status(400).json({
                message: "Title and deadline are required"
            });
        }

        const parsedDeadline = new Date(deadline);

        if (Number.isNaN(parsedDeadline.getTime())) {
            return res.status(400).json({
                message: "Invalid deadline"
            });
        }

        const task = await Task.create({
            title,
            description,
            priority,
            status,
            deadline: parsedDeadline,
            user: req.user.id
        });

        return res.status(201).json({
            message: "Task created successfully",
            task
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message
            });
        }

        console.error("Create task error:", error);

        return res.status(500).json({
            message: "Unable to create task"
        });
    }
};


// GET ALL TASKS
const getTasks = async (req, res) => {
    try {
        const {
            status,
            priority,
            search,
            sortBy
        } = req.query;

        const filter = {
            user: req.user.id
        };

        // Filter by status
        if (status) {
            filter.status = status;
        }

        // Filter by priority
        if (priority) {
            filter.priority = priority;
        }

        // Search by title
        if (search) {
            filter.title = {
                $regex: search,
                $options: "i"
            };
        }

        // Sorting
        const sortOptions = {
            deadline: { deadline: 1 },
            newest: { createdAt: -1 },
            oldest: { createdAt: 1 }
        };

        const sort = sortOptions[sortBy] || {
            createdAt: -1
        };

        const tasks = await Task.find(filter)
            .sort(sort)
            .lean();

        return res.status(200).json({
            count: tasks.length,
            tasks
        });

    } catch (error) {
        console.error("Get tasks error:", error);

        return res.status(500).json({
            message: "Unable to fetch tasks"
        });
    }
};


// GET SINGLE TASK
const getTaskById = async (req, res) => {
    try {
        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        return res.status(200).json({
            task
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        console.error("Get task error:", error);

        return res.status(500).json({
            message: "Unable to fetch task"
        });
    }
};


// UPDATE TASK
const updateTask = async (req, res) => {
    try {
        const allowedFields = [
            "title",
            "description",
            "priority",
            "status",
            "deadline"
        ];

        const updates = {};

        // Only allow specified fields
        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid fields provided for update"
            });
        }

        if (
            updates.title !== undefined &&
            (!updates.title.trim() ||
             updates.title.trim().length > 100)
        ) {
            return res.status(400).json({
                message: "Title must be between 1 and 100 characters"
            });
        }

        if (updates.deadline !== undefined) {
            const parsedDeadline = new Date(updates.deadline);

            if (Number.isNaN(parsedDeadline.getTime())) {
                return res.status(400).json({
                    message: "Invalid deadline"
                });
            }

            updates.deadline = parsedDeadline;
        }

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        return res.status(200).json({
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message
            });
        }

        console.error("Update task error:", error);

        return res.status(500).json({
            message: "Unable to update task"
        });
    }
};


// DELETE TASK
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        return res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        console.error("Delete task error:", error);

        return res.status(500).json({
            message: "Unable to delete task"
        });
    }
};


module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
};
