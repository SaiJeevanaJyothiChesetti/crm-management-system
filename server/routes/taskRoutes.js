const express = require("express");
const {
  completeTask,
  createTask,
  getTasks,
  updateTask,
} = require("../controllers/taskController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/").get(protect, getTasks).post(protect, createTask);
router.put("/:id", protect, updateTask);
router.patch("/:id/complete", protect, completeTask);

module.exports = router;
