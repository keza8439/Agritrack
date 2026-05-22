const db = require("../config/db");

// CREATE
exports.createSubject = (req, res) => {
  const { SubjectName, MaxMarks, PassMark } = req.body;

  db.query(
    "INSERT INTO Subject SET ?",
    { SubjectName, MaxMarks, PassMark },
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Subject added", id: result.insertId });
    }
  );
};

// GET ALL
exports.getSubjects = (req, res) => {
  db.query("SELECT * FROM Subject", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// GET ONE
exports.getSubjectById = (req, res) => {
  db.query("SELECT * FROM Subject WHERE SubjectCode=?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result[0]);
  });
};

// UPDATE
exports.updateSubject = (req, res) => {
  const { SubjectName, MaxMarks, PassMark } = req.body;

  db.query(
    "UPDATE Subject SET SubjectName=?, MaxMarks=?, PassMark=? WHERE SubjectCode=?",
    [SubjectName, MaxMarks, PassMark, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Subject updated" });
    }
  );
};

// DELETE
exports.deleteSubject = (req, res) => {
  db.query("DELETE FROM Subject WHERE SubjectCode=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Subject deleted" });
  });
};