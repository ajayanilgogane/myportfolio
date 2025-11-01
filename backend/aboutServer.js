const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

//  Connect MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Root@123",
  database: "SPS"
});

// Test connection
db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL Database");
  }
});

// Route to get about data
app.get("/api/about", (req, res) => {
  const sql = "SELECT * FROM about LIMIT 1";

  db.query(sql, (err, result) => {
    if (err) {
      console.error("❌ Error fetching about data:", err);
      res.status(500).json({ error: "Database error" });
    } else if (result.length === 0) {
      console.warn("⚠️ No about data found in database");
      res.status(404).json({ message: "No about data found" });
    } else {
      res.json(result[0]);
    }
  });
});

// Fetching Education//
app.get("/api/education", (req, res) => {
  db.query("SELECT * FROM education", (err, results) => {
    if (err) {
      console.error("Error fetching education data:", err);
      res.status(500).json({ error: "Database error" });
    } else {
      res.json(results);
    }
  });
});
// Projects Fetcing
app.get("/api/projects", (req, res) => {
  db.query("SELECT * FROM projects", (err, results) => {
    if (err) {
      console.error("Error fetching projects:", err);
      res.status(500).json({ error: "Database error" });
    } else {
      res.json(results);
    }
  });
});
//SKills Fetching
app.get("/api/skills", (req, res) => {
  db.query("SELECT * FROM skills", (err, results) => {
    if (err) {
      console.error("Error fetching skills:", err);
      res.status(500).json({ error: "Database error" });
    } else {
      res.json(results);
    }
  });
});
//Contact Fetching

app.get("/api/contact", (req,res)=>{
    db.query("SELECT * FROM contacts", (err.results))
    if(err){
        console.error("Contact data not fetced",err);
        res.status(500).json({error:"Database Error"});

    }else{
        res.json(results);
    }
    });


//Update 
app.put("/api/skills/:id", (req, res) => {
  const { id } = req.params;
  const { name, category,icon,color } = req.body;

  if (!category|| !name || !icon ||!color) {
    return res.status(400).json({ error: "all fields are required' are required" });
  }

  const sql = "UPDATE skills SET name = ?, category = ? icon=? color=? WHERE id = ?";
  db.query(sql, [name, level, id], (err, result) => {
    if (err) {
      console.error("Error updating skill:", err);
      return res.status(500).json({ error: "Database update error" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Skill not found" });
    }

    console.log(" Skill updated:", { id,category, name,icon,color });
    res.json({ message: "Skill updated successfully!" });
  });
});


//  Start our backend server
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
