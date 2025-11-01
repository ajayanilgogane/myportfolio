const express = require("express");
const bodyParser = require("body-parser");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ✅ MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root", // your MySQL username
  password: "Root@123", // your MySQL password
  database: "SPS",
});

db.connect((err) => {
  if (err) {
    console.log(" Database connection failed:", err);
  } else {
    console.log(" Connected to MySQL database");
  }
});

// API to store contact form data
app.post("/submit-query", (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).send("All fields are required.");
  }

  const sql = "INSERT INTO queries (name, email, subject, message) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, email, subject, message], (err, result) => {
    if (err) {
      console.error(" Error inserting data:", err);
      return res.status(500).send("Database error");
    }
    console.log(" Query saved successfully!");
    res.status(200).send("Query stored in database!");
  });
});

const PORT = 5001;
app.listen(PORT, () => console.log(` Server running on http://localhost:${PORT}`));
