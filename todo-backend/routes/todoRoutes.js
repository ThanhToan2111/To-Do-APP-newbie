const express = require("express");
const Todo = require("../models/Todo");

const router = express.Router();

// Lấy danh sách todos
router.get("/", async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});

// Thêm todo
router.post("/", async (req, res) => {
  const newTodo = new Todo({ text: req.body.text });
  await newTodo.save();
  res.json(newTodo);
});

// Toggle completed
router.put("/:id", async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  todo.completed = !todo.completed;
  await todo.save();
  res.json(todo);
});

// Xóa todo
router.delete("/:id", async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Todo deleted" });
});

module.exports = router;
