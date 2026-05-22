const db = require("../config/db");

// CREATE
exports.createStudent = (req, res) => {
  const { FirstName, LastName, DateOfBirth, Gender, ClassLevel, ParentPhone } = req.body;

  db.query(
    "INSERT INTO Student SET ?",
    { FirstName, LastName, DateOfBirth, Gender, ClassLevel, ParentPhone },
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Student added", id: result.insertId });
    }
  );
};

// GET ALL
exports.getStudents = (req, res) => {
  db.query("SELECT * FROM Student", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// GET ONE
exports.getStudentById = (req, res) => {
  db.query("SELECT * FROM Student WHERE StudentID=?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result[0]);
  });
};

// UPDATE
exports.updateStudent = (req, res) => {
  const { FirstName, LastName, DateOfBirth, Gender, ClassLevel, ParentPhone } = req.body;

  db.query(
    `UPDATE Student SET FirstName=?, LastName=?, DateOfBirth=?, Gender=?, ClassLevel=?, ParentPhone=? WHERE StudentID=?`,
    [FirstName, LastName, DateOfBirth, Gender, ClassLevel, ParentPhone, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Student updated" });
    }
  );
};

// DELETE
exports.deleteStudent = (req, res) => {
  db.query("DELETE FROM Student WHERE StudentID=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student deleted" });
  });
};