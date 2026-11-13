// modules 
const express = require("express");
const pool = require('./public/js/db');
const path = require("path");

const app = express();
const PORT = 3000;

// Set EJS as the view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve CSS, images, and JavaScript files
app.use(express.static(path.join(__dirname, "public")));

// Parsing form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Homepage
app.get("/", (req, res) => {
    res.render("index");
});

app.get("/about", (req, res) => {
    res.render("about");
});

app.get("/contact", (req, res) => {
    res.render("contact");
});

app.get("/services", (req, res) => {
    res.render("services");
});

app.get("/request", (req, res) => {
    res.render("request");
});

app.get("/jobs", (req, res) => {
    res.render("jobs");
});

app.get("/confirmation", (req, res) => {
    res.render("confirmation");
});

// Login page
app.get("/login", (req, res) => {
    res.render("login");
});

// Customer registration page
app.get("/register", (req, res) => {
    res.render("register");
});

// Database Tests

// Simply renders our vehicles table
app.get("/db/db_test", (req, res) => { 
    res.render("db_test"); 
});

// Our actual api endpoint that makes the SQL query
app.get("/api/db_test", async (req, res) => {
  try {
    const result = await pool.query(` 
      SELECT * FROM vehicles`);
    res.json(result.rows);
  } catch (err) {
    console.log(err);
  }
});

// Checks database connection 
app.get("/db/health", async (req, res) => {
  try {
    const result = await pool.query('SELECT 1 AS ok');
    res.json({ status: 'ok', database: result.rows[0].ok === 1 });
  } catch (err) {
    console.error('Health check failed:', err.message);
    res.status(500).json({ status: 'error', message: err.message });
  }
});

app.use((req, res) => {
    res.status(404).render("404");
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
