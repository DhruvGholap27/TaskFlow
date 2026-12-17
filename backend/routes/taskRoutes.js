
const express = require("express");

const router = express.Router();

const {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
} = require("../controllers/taskController");

const { protect } = require("../middleware/authMiddleware");

// All task routes require authentication
router.use(protect);

// Task endpoints
router.route("/")
    .post(createTask)
    .get(getTasks);

router.route("/:id")
    .get(getTaskById)
    .put(updateTask)
    .delete(deleteTask);

module.exports = router;
