// modules 
const bcrypt = require("bcrypt");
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

// Create a customer account
app.post("/register", async (req, res) => {
    const body = req.body || {};

    const name = typeof body.name === "string"
        ? body.name.trim() : "";

    const email = typeof body.email === "string"
        ? body.email.trim().toLowerCase() : "";

    const phone = typeof body.phone === "string"
        ? body.phone.trim() : "";

    const username = typeof body.username === "string"
        ? body.username.trim() : "";

    const password = typeof body.password === "string"
        ? body.password : "";

    const confirmPassword = typeof body.confirmPassword === "string"
        ? body.confirmPassword : "";

    const showError = (status, message) => {
        return res.status(status).render("register", {
            error: message
        });
    };

    if (!name || name.length > 100) {
        return showError(400, "Enter a name of up to 100 characters.");
    }

    if (
        email.length > 255 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
        return showError(400, "Enter a valid email address.");
    }

    if (phone.length > 20) {
        return showError(400, "Phone numbers can contain up to 20 characters.");
    }

    if (!username || username.length > 100) {
        return showError(400, "Enter a username of up to 100 characters.");
    }

    if (
        password.length < 12 ||
        Buffer.byteLength(password, "utf8") > 72
    ) {
        return showError(
            400,
            "Use at least 12 characters and no more than 72 bytes for your password."
        );
    }

    if (password !== confirmPassword) {
        return showError(400, "The passwords do not match.");
    }

    let client;

    try {
        const passwordHash = await bcrypt.hash(password, 12);

        client = await pool.connect();
        await client.query("BEGIN");

        const result = await client.query(
            `INSERT INTO customers (name, email, phone)
             VALUES ($1, $2, $3)
             RETURNING customer_id`,
            [name, email, phone || null]
        );

        const customerId = result.rows[0].customer_id;

        await client.query(
            `INSERT INTO customer_credentials
                (customer_id, username, password_hash, creation_date)
             VALUES ($1, $2, $3, CURRENT_TIMESTAMP)`,
            [customerId, username, passwordHash]
        );

        await client.query("COMMIT");

        return res.redirect("/login?registered=1");
    } catch (err) {
        if (client) {
            await client.query("ROLLBACK").catch(() => {});
        }

        if (err.code === "23505") {
            return showError(
                409,
                "That email or username is already registered."
            );
        }

        console.error("Registration failed:", err.message);

        return showError(
            500,
            "Unable to create your account. Please try again."
        );
    } finally {
        if (client) {
            client.release();
        }
    }
});

app.use((req, res) => {
    res.status(404).render("404");
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
