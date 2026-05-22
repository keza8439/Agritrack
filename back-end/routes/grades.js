const express = require("express");
const router = express.Router();
const db = require("../config/db");

// ADD GRADE
router.post("/", (req, res) => {
  const { Score, Term, AcademicYear, StudentID, SubjectCode } = req.body;

  const sql = "INSERT INTO Grade SET ?";
  db.query(sql, { Score, Term, AcademicYear, StudentID, SubjectCode }, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Grade added", id: result.insertId });
  });
});

// GET ALL GRADES
router.get("/", (req, res) => {
  const sql = `
    SELECT g.*, s.FirstName, s.LastName, sub.SubjectName
    FROM Grade g
    JOIN Student s ON g.StudentID = s.StudentID
    JOIN Subject sub ON g.SubjectCode = sub.SubjectCode
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// UPDATE GRADE
router.put("/:id", (req, res) => {
  const { Score, Term, AcademicYear } = req.body;

  const sql = `UPDATE Grade SET Score=?, Term=?, AcademicYear=? WHERE GradeID=?`;

  db.query(sql, [Score, Term, AcademicYear, req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Grade updated" });
  });
});

// DELETE GRADE
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM Grade WHERE GradeID=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Grade deleted" });
  });
});

module.exports = router;