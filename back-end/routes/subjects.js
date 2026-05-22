const express = require("express");
const router = express.Router();
const db = require("../config/db");

// CREATE SUBJECT
router.post("/", (req, res) => {
  const { SubjectName, MaxMarks, PassMark } = req.body;

  const sql = "INSERT INTO Subject SET ?";
  db.query(sql, { SubjectName, MaxMarks, PassMark }, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Subject added", id: result.insertId });
  });
});

// GET ALL SUBJECTS
router.get("/", (req, res) => {
  db.query("SELECT * FROM Subject", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// GET ONE SUBJECT
router.get("/:id", (req, res) => {
  db.query("SELECT * FROM Subject WHERE SubjectCode=?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result[0]);
  });
});

// UPDATE SUBJECT
router.put("/:id", (req, res) => {
  const { SubjectName, MaxMarks, PassMark } = req.body;

  const sql = `UPDATE Subject SET SubjectName=?, MaxMarks=?, PassMark=? WHERE SubjectCode=?`;

  db.query(sql, [SubjectName, MaxMarks, PassMark, req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Subject updated" });
  });
});

// DELETE SUBJECT
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM Subject WHERE SubjectCode=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Subject deleted" });
  });
});

module.exports = router;