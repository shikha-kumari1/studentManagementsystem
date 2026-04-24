const express = require("express");
const router = express.Router();
const db = require("../db");

// GET courses
router.get("/", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM courses");
  res.json({ success: true, data: rows });
});

// ADD course
router.post("/", async (req, res) => {
  const { course_name, course_code, credits, instructor } = req.body;

  await db.query(
    "INSERT INTO courses (course_name, course_code, credits, instructor) VALUES (?, ?, ?, ?)",
    [course_name, course_code, credits, instructor],
  );

  res.json({ success: true });
});

// DELETE course
router.delete("/:id", async (req, res) => {
  await db.query("DELETE FROM courses WHERE course_id = ?", [req.params.id]);
  res.json({ success: true });
});

module.exports = router;
