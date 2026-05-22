const db = require("../config/db");

// CREATE
exports.createGrade = (req, res) => {
  const { Score, Term, AcademicYear, StudentID, SubjectCode } = req.body;

  db.query(
    "INSERT INTO Grade SET ?",
    { Score, Term, AcademicYear, StudentID, SubjectCode },
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Grade added", id: result.insertId });
    }
  );
};

// GET ALL
exports.getGrades = (req, res) => {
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
};

// UPDATE
exports.updateGrade = (req, res) => {
  const { Score, Term, AcademicYear } = req.body;

  db.query(
    "UPDATE Grade SET Score=?, Term=?, AcademicYear=? WHERE GradeID=?",
    [Score, Term, AcademicYear, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Grade updated" });
    }
  );
};

// DELETE
exports.deleteGrade = (req, res) => {
  db.query("DELETE FROM Grade WHERE GradeID=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Grade deleted" });
  });
};