const express = require("express");
const router = express.Router();
const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER
router.post("/register", async (req, res) => {
  const { FullName, Email, Password, Role } = req.body;

  const hashed = await bcrypt.hash(Password, 10);

  db.query(
    "INSERT INTO User (FullName, Email, Password, Role) VALUES (?, ?, ?, ?)",
    [FullName, Email, hashed, Role],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "User registered" });
    }
  );
});

// LOGIN
router.post("/login", (req, res) => {
  const { Email, Password } = req.body;

  db.query("SELECT * FROM User WHERE Email=?", [Email], async (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.length === 0) return res.status(400).json({ message: "User not found" });

    const user = result[0];

    const valid = await bcrypt.compare(Password, user.Password);
    if (!valid) return res.status(400).json({ message: "Wrong password" });

    const token = jwt.sign({ id: user.UserID }, "secretkey");

    res.json({ message: "Login success", token });
  });
});

module.exports = router;