const express = require("express");
const router = express.Router();
const db = require("../config/db");

// STUDENT AVERAGE + PASS/FAIL
router.get("/student-performance", (req, res) => {
  const sql = `
    SELECT 
      s.StudentID,
      s.FirstName,
      s.LastName,
      AVG(g.Score) AS AverageScore,
      CASE 
        WHEN AVG(g.Score) >= 50 THEN 'PASS'
        ELSE 'FAIL'
      END AS Status
    FROM Grade g
    JOIN Student s ON g.StudentID = s.StudentID
    GROUP BY s.StudentID
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// TOP 5 STUDENTS
router.get("/top-students", (req, res) => {
  const sql = `
    SELECT 
      s.StudentID,
      s.FirstName,
      s.LastName,
      AVG(g.Score) AS AverageScore
    FROM Grade g
    JOIN Student s ON g.StudentID = s.StudentID
    GROUP BY s.StudentID
    ORDER BY AverageScore DESC
    LIMIT 5
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// SUBJECT CLASS AVERAGE
router.get("/subject-average", (req, res) => {
  const sql = `
    SELECT 
      sub.SubjectName,
      AVG(g.Score) AS AverageScore
    FROM Grade g
    JOIN Subject sub ON g.SubjectCode = sub.SubjectCode
    GROUP BY sub.SubjectCode
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

module.exports = router;