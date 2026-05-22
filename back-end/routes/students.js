const express = require("express");
const router = express.Router();
const db = require("../config/db");

// CREATE
router.post("/", (req, res) => {
  const { FirstName, LastName, DateOfBirth, Gender, ClassLevel, ParentPhone } = req.body;

  const sql = "INSERT INTO Student SET ?";
  db.query(sql, { FirstName, LastName, DateOfBirth, Gender, ClassLevel, ParentPhone }, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student added", id: result.insertId });
  });
});

// GET ALL
router.get("/", (req, res) => {
  db.query("SELECT * FROM Student", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// GET ONE
router.get("/:id", (req, res) => {
  db.query("SELECT * FROM Student WHERE StudentID=?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result[0]);
  });
});

// UPDATE
router.put("/:id", (req, res) => {
  const { FirstName, LastName, DateOfBirth, Gender, ClassLevel, ParentPhone } = req.body;

  const sql = `UPDATE Student SET FirstName=?, LastName=?, DateOfBirth=?, Gender=?, ClassLevel=?, ParentPhone=? WHERE StudentID=?`;

  db.query(sql, [FirstName, LastName, DateOfBirth, Gender, ClassLevel, ParentPhone, req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student updated" });
  });
});

// DELETE
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM Student WHERE StudentID=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student deleted" });
  });
});

module.exports = router;