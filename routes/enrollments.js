const express = require("express");
const router = express.Router();
const db = require("../db");

// GET enrollments with JOIN (simple)
//many to many relationship
router.get("/", async (req, res) => {
  const [rows] = await db.query(`
    SELECT 
      e.enrollment_id,
      CONCAT(s.first_name, ' ', s.last_name) AS student_name,
      c.course_name,
      c.course_code,
      e.grade,
      e.status
    FROM enrollments e
    JOIN students s ON e.student_id = s.student_id
    JOIN courses c ON e.course_id = c.course_id
  `);

  res.json({ success: true, data: rows });
});

// ADD enrollment
router.post("/", async (req, res) => {
  const { student_id, course_id, grade, status } = req.body;

  await db.query(
    "INSERT INTO enrollments (student_id, course_id, grade, status) VALUES (?, ?, ?, ?)",
    [student_id, course_id, grade, status],
  );

  res.json({ success: true });
});

// DELETE enrollment
router.delete("/:id", async (req, res) => {
  await db.query("DELETE FROM enrollments WHERE enrollment_id = ?", [
    req.params.id,
  ]);
  res.json({ success: true });
});

module.exports = router;
