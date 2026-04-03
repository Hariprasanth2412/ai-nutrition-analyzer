const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("public"));

// CREATE DATABASE
const db = new sqlite3.Database("./nutrition.db", (err) => {
  if (err) console.error(err.message);
  else console.log("SQLite DB Connected");
});

// CREATE TABLES
db.run(`CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT,
  password TEXT
)`);

db.run(`CREATE TABLE IF NOT EXISTS food (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  food TEXT,
  calories INTEGER
)`);

// REGISTER
app.post("/register", (req, res) => {
  const { username, password } = req.body;

  db.run(
    "INSERT INTO users (username, password) VALUES (?, ?)",
    [username, password],
    function (err) {
      if (err) return res.send("Error");
      res.send("Registered");
    }
  );
});

// LOGIN
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.get(
    "SELECT * FROM users WHERE username=? AND password=?",
    [username, password],
    (err, row) => {
      if (row) res.send("Login Success");
      else res.send("Invalid");
    }
  );
});

// SAVE FOOD
app.post("/food", (req, res) => {
  const { food, calories } = req.body;

  db.run(
    "INSERT INTO food (food, calories) VALUES (?, ?)",
    [food, calories],
    function (err) {
      if (err) return res.send("Error");
      res.send("Saved");
    }
  );
});

// GET FOOD
app.get("/food", (req, res) => {
  db.all("SELECT * FROM food", [], (err, rows) => {
    res.json(rows);
  });
});

app.listen(3000, () => console.log("Server running..."));