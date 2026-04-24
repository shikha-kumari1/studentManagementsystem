const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all students
router.get("/", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM students");
  res.json({ success: true, data: rows });
});

// ADD student
router.post("/", async (req, res) => {
  const { first_name, last_name, email, phone, gender, date_of_birth } =
    req.body;

  await db.query(
    "INSERT INTO students (first_name, last_name, email, phone, gender, date_of_birth) VALUES (?, ?, ?, ?, ?, ?)",
    [first_name, last_name, email, phone, gender, date_of_birth],
  );

  res.json({ success: true });
});

// DELETE student
router.delete("/:id", async (req, res) => {
  await db.query("DELETE FROM students WHERE student_id = ?", [req.params.id]);
  res.json({ success: true });
});

module.exports = router;
