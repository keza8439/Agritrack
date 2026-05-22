const express = require("express");
const cors = require("cors");
require("dotenv").config();
require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

// Routes - Using plural "users" to match your router file
app.use("/api/users", require("./routes/users"));
app.use("/api/students", require("./routes/students"));
app.use("/api/subjects", require("./routes/subjects"));
app.use("/api/grades", require("./routes/grades"));
app.use("/api/reports", require("./routes/reports"));
const PORT = 9000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});