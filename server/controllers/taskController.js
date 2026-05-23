const Activity = require("../models/Activity");
const Task = require("../models/Task");

const createTask = async (req, res) => {
  const task = await Task.create({
    ...req.body,
    createdBy: req.user._id,
  });

  await Activity.create({
    message: `Task created: ${task.title}`,
    type: "task",
    task: task._id,
    user: req.user._id,
  });

  res.status(201).json(task);
};

const getTasks = async (req, res) => {
  const tasks = await Task.find().populate("lead", "company clientName").sort({
    createdAt: -1,
  });
  res.json(tasks);
};

const updateTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  Object.assign(task, req.body);
  const updatedTask = await task.save();

  await Activity.create({
    message: `Task updated: ${updatedTask.title}`,
    type: "task",
    task: updatedTask._id,
    user: req.user._id,
  });

  res.json(updatedTask);
};

const completeTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  task.status = "Completed";
  const completedTask = await task.save();

  await Activity.create({
    message: `Task completed: ${completedTask.title}`,
    type: "task",
    task: completedTask._id,
    user: req.user._id,
  });

  res.json(completedTask);
};

module.exports = { createTask, getTasks, updateTask, completeTask };
