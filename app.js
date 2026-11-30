// Modules
const bcrypt = require("bcrypt");
const express = require("express");
const pool = require("./public/js/db");
const path = require("path");
const session = require("express-session");
const multer = require("multer");
const { randomUUID } = require("node:crypto");
const { sendEmail } = require("./utils/emailService");

const {
    validateAccountSession,
    loadAdminAccounts,
    registerAdminAccountRoutes
} = require("./utils/adminAccountRoutes");

const app = express();
const PORT = 3000;

// Set EJS as the view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve CSS, images, and JavaScript files
app.use(express.static(path.join(__dirname, "public")));

// Parse form data and JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Configure sessions
if (!process.env.SESSION_SECRET) {
    throw new Error("SESSION_SECRET is missing from .env");
}

app.use(session({
    name: "shop.sid",
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 1000 * 60 * 60 * 2
    }
}));

app.use((req, res, next) => validateAccountSession(req, res, next, pool));

// Make the current user available to EJS pages
app.use((req, res, next) => {
    res.locals.currentUser = req.session.user || null;
    next();
});

// Restrict pages to specific account roles
function requireRole(...allowedRoles) {
    return (req, res, next) => {
        if (!req.session.user) {
            return res.redirect("/login");
        }

        if (!allowedRoles.includes(req.session.user.role)) {
            return res.status(403).send(
                "You do not have permission to access this page."
            );
        }

        next();
    };
}

// Homepage
app.get("/", (req, res) => {
    if (req.session.user?.role === "admin") {
        return res.redirect("/admin");
    }

    if (req.session.user?.role === "mechanic") {
        return res.redirect("/jobs");
    }

    res.render("index");
});

app.get("/about", (req, res) => {
    res.render("about");
});

app.get("/contact", (req, res) => {
    res.render("contact");
});

// Process the contact form
app.post("/contact", async (req, res) => {
    const body = req.body || {};

    const name = typeof body.name === "string"
        ? body.name.trim() : "";

    const email = typeof body.email === "string"
        ? body.email.trim() : "";

    const message = typeof body.message === "string"
        ? body.message.trim() : "";

    if (
        !name || name.length > 100 ||
        email.length > 254 ||
        /[\r\n]/.test(email) ||
        !/^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]+$/.test(email) ||
        !message || message.length > 5000
    ) {
        return res.status(400).render("contact", {
            error: "Enter a valid name, email, and message."
        });
    }

    // Send the customer's message to the shop
    try {
        await sendEmail({
            to: process.env.EMAIL_TO,
            replyTo: email,
            subject: "New Auto Repair Service Contact Message",
            text: [
                `Name: ${name}`,
                `Email: ${email}`,
                "",
                "Message:",
                message
            ].join("\n")
        });
    } catch (err) {
        console.error("Contact email failed:", err.message);

        return res.status(502).render("contact", {
            error: "Unable to send your message. Please try again later."
        });
    }

    // Send a confirmation to the customer
    let confirmationSent = false;

    try {
        await sendEmail({
            to: email,
            subject: "We received your message",
            text: [
                `Hello ${name},`,
                "",
                "Thank you for contacting Auto Repair Service.",
                "We received your message and will respond as soon as possible."
            ].join("\n")
        });

        confirmationSent = true;
    } catch (err) {
        console.error("Confirmation email failed:", err.message);
    }

    return res.render("contact", {
        success: confirmationSent
            ? "Your message was sent! A confirmation email is on its way."
            : "Your message was sent, but we could not send your confirmation email."
    });
});

app.get("/services", (req, res) => {
    res.render("services");
});

// Repair form available to guests and customers
app.get("/request", (req, res) => {
    res.render("request");
});

// Repair submission confirmation
app.get("/confirmation", (req, res) => {
    res.render("confirmation");
});

function validTicketId(value) {
    return typeof value === "string" && /^[1-9]\d{0,9}$/.test(value)
        && Number(value) <= 2147483647;
}

app.post("/admin/requests/:id/assign", requireRole("admin"), async (req, res) => {
    const { mechanicId, previousMechanic } = req.body || {};

    if (!validTicketId(req.params.id) || !validTicketId(mechanicId)
        || (previousMechanic !== "" && !validTicketId(previousMechanic))) {
        return res.status(400).send("Choose a mechanic for a valid repair request.");
    }

    const result = await pool.query(`
        UPDATE repair_requests SET mechanic_id = $2
        WHERE request_id = $1 AND status <> 'completed'
          AND mechanic_id IS NOT DISTINCT FROM $3
          AND EXISTS (SELECT 1 FROM mechanic_credentials WHERE mechanic_id = $2)
    `, [req.params.id, mechanicId, previousMechanic || null]);

    if (!result.rowCount) {
        return res.status(409).send("Assignment unavailable. Return to the admin dashboard and refresh.");
    }

    res.redirect(303, "/admin");
});

app.post("/jobs/:id/claim", requireRole("mechanic"), async (req, res) => {
    if (!validTicketId(req.params.id)) {
        return res.status(400).send("Invalid repair request.");
    }

    const result = await pool.query(`
        UPDATE repair_requests SET mechanic_id = $2
        WHERE request_id = $1 AND mechanic_id IS NULL AND status = 'pending'
    `, [req.params.id, req.session.user.id]);

    if (!result.rowCount) {
        return res.status(409).send("This repair is no longer available. Return to the jobs dashboard and refresh.");
    }

    res.redirect(303, "/jobs");
});

app.post("/jobs/:id/status", requireRole("mechanic"), async (req, res) => {
    const status = req.body?.status;

    if (!validTicketId(req.params.id) || !["in_progress", "completed"].includes(status)) {
        return res.status(400).send("Invalid repair request or status.");
    }

    const previousStatus = status === "in_progress" ? "pending" : "in_progress";

    const result = await pool.query(`
        UPDATE repair_requests SET status = $3
        WHERE request_id = $1 AND mechanic_id = $2 AND status = $4
    `, [req.params.id, req.session.user.id, status, previousStatus]);

    if (!result.rowCount) {
        return res.status(409).send("This job cannot be updated. Return to the jobs dashboard and refresh.");
    }

    res.redirect(303, "/jobs");
});

// Mechanic Dashboard
app.get("/jobs", requireRole("mechanic"), async (req, res) => {
    try {
        const availableJobs = await pool.query(`
            SELECT r.*, v.year, v.make, v.model
            FROM repair_requests r
            JOIN vehicles v ON r.vehicle_id = v.vehicle_id
            WHERE r.mechanic_id IS NULL
            AND r.status = 'pending'
            ORDER BY r.urgent DESC NULLS LAST, r.request_id
        `);

        const assignedJobs = await pool.query(`
            SELECT r.*, v.year, v.make, v.model
            FROM repair_requests r
            JOIN vehicles v ON r.vehicle_id = v.vehicle_id
            WHERE r.mechanic_id = $1
            ORDER BY r.request_id
        `, [req.session.user.id]);

        res.render("jobs", {
            availableJobs: availableJobs.rows,
            assignedJobs: assignedJobs.rows
        });

    } catch (err) {
        console.error("Mechanic dashboard error:", err.message);
        res.status(500).send("Unable to load repair jobs.");
    }
});

registerAdminAccountRoutes(app, pool, requireRole);

// Administrator Dashboard
app.get("/admin", requireRole("admin"), async (req, res) => {
    try {
        const requests = await pool.query(`
            SELECT r.*, v.year, v.make, v.model,
                   c.name AS customer_name,
                   m.name AS mechanic_name
            FROM repair_requests r
            JOIN vehicles v ON r.vehicle_id = v.vehicle_id
            JOIN customers c ON v.customer_id = c.customer_id
            LEFT JOIN mechanics m ON r.mechanic_id = m.mechanic_id
            ORDER BY r.request_id
        `);

        const mechanics = await pool.query(`
            SELECT m.mechanic_id, m.name, m.email, m.phone,
                   COUNT(r.request_id) AS assigned_jobs
            FROM mechanics m
            JOIN mechanic_credentials mc USING (mechanic_id)
            LEFT JOIN repair_requests r
                ON m.mechanic_id = r.mechanic_id
                AND r.status <> 'completed'
            GROUP BY m.mechanic_id, m.name, m.email, m.phone
            ORDER BY m.mechanic_id
        `);

        const accountData = await loadAdminAccounts(req, pool);

        res.render("admin", {
            requests: requests.rows,
            mechanics: mechanics.rows,
            ...accountData
        });
    } catch (err) {
        console.error("Admin dashboard error:", err.message);
        res.status(500).send("Unable to load administrator dashboard.");
    }
});

// Login page
app.get("/login", (req, res) => {
    res.render("login");
});

const updateLastLogin = {
    customer: "UPDATE customer_credentials SET last_login = CURRENT_TIMESTAMP WHERE customer_id = $1",
    mechanic: "UPDATE mechanic_credentials SET last_login = CURRENT_TIMESTAMP WHERE mechanic_id = $1",
    admin: "UPDATE admin_credentials SET last_login = CURRENT_TIMESTAMP WHERE admin_id = $1"
};

// Process login for customers, mechanics, and admins
app.post("/login", async (req, res) => {
    const body = req.body || {};

    const username = typeof body.username === "string"
        ? body.username.trim()
        : "";

    const password = typeof body.password === "string"
        ? body.password
        : "";

    const role = body.role === undefined ? "" : body.role;

    const loginError = (status, message) => {
        return res.status(status).render("login", {
            error: message
        });
    };

    if (
        !["", "customer", "mechanic", "admin"].includes(role) ||
        !username ||
        username.length > 100 ||
        !password ||
        Buffer.byteLength(password, "utf8") > 72
    ) {
        return loginError(400, "Enter a valid username and password.");
    }

    try {
        const { rows } = await pool.query(
            `SELECT id, name, username, password_hash, role
             FROM (
                 SELECT c.customer_id AS id, c.name, cc.username,
                        cc.password_hash, 'customer' AS role
                 FROM customers c
                 JOIN customer_credentials cc USING (customer_id)
                 WHERE cc.username = $1 OR c.email = $1

                 UNION ALL

                 SELECT m.mechanic_id AS id, m.name, mc.username,
                        mc.password_hash, 'mechanic' AS role
                 FROM mechanics m
                 JOIN mechanic_credentials mc USING (mechanic_id)
                 WHERE mc.username = $1

                 UNION ALL

                 SELECT ac.admin_id AS id, ac.username AS name, ac.username,
                        ac.password_hash, 'admin' AS role
                 FROM admin_credentials ac
                 WHERE ac.username = $1
             ) AS accounts
             WHERE $2 = '' OR accounts.role = $2`,
            [username, role]
        );

        const matchingAccounts = [];

        for (const account of rows) {
            if (await bcrypt.compare(password, account.password_hash)) {
                matchingAccounts.push(account);
            }
        }

        if (matchingAccounts.length === 0) {
            return loginError(401, "Invalid username or password.");
        }

        if (matchingAccounts.length > 1) {
            return loginError(
                409,
                "More than one account matches. Specify an account role."
            );
        }

        const account = matchingAccounts[0];

        await pool.query(updateLastLogin[account.role], [account.id]);

        // Replace any previous session after successful login
        req.session.regenerate((err) => {
            if (err) {
                console.error("Session creation failed:", err.message);
                return loginError(500, "Unable to log in. Please try again.");
            }

            req.session.user = {
                id: account.id,
                name: account.name,
                username: account.username,
                role: account.role
            };

            req.session.save((err) => {
                if (err) {
                    console.error("Session save failed:", err.message);
                    req.session.destroy(() => {});

                    return loginError(
                        500,
                        "Unable to log in. Please try again."
                    );
                }

                // Redirect users according to their account role
                if (account.role === "admin") {
                    return res.redirect("/admin");
                }

                if (account.role === "mechanic") {
                    return res.redirect("/jobs");
                }

                return res.redirect("/");
            });
        });

    } catch (err) {
        console.error("Login failed:", err.message);
        return loginError(500, "Unable to log in. Please try again.");
    }
});

// Check the current login session
app.get("/api/me", (req, res) => {
    res.set("Cache-Control", "no-store");

    if (!req.session.user) {
        return res.status(401).json({
            loggedIn: false
        });
    }

    return res.json({
        loggedIn: true,
        user: req.session.user
    });
});

// Customer registration page
app.get("/register", (req, res) => {
    res.render("register");
});

// Create a customer account
app.post("/register", async (req, res) => {
    console.log("Registration POST received");

    res.on("finish", () => {
        console.log("Registration response:", res.statusCode);
        console.log("Redirect:", res.getHeader("location") || "none");
    });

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
        return showError(
            400,
            "Phone numbers can contain up to 20 characters."
        );
    }

    if (!username || username.length > 100) {
        return showError(
            400,
            "Enter a username of up to 100 characters."
        );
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

// Database

const uploadRepairPhoto = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 1,
        fields: 10
    }
}).single("photo");

app.post("/request", (req, res, next) => {
    uploadRepairPhoto(req, res, (err) => {
        if (err?.code === "LIMIT_FILE_SIZE") {
            return res.status(413).send(
                "Choose a photo that is 5 MB or smaller."
            );
        }

        if (err) {
            return res.status(400).send(
                "Unable to read the repair form."
            );
        }

        return next();
    });

}, async (req, res) => {
    const body = req.body || {};

    const field = (name) =>
        typeof body[name] === "string" ? body[name].trim() : "";

    const name = field("name");
    const email = field("email").toLowerCase();
    const phone = field("phone");
    const make = field("make");
    const model = field("model");
    const year = Number(field("year"));
    const issue = field("issue");
    const description = field("description");
    const dropoff = field("dropoff");
    const urgent = body.urgent === "yes";

    const services = [
        "Oil Change",
        "Brake Repair",
        "Engine Diagnostics",
        "Tire Service",
        "Other"
    ];

    if (
        !name || name.length > 100 ||
        email.length > 255 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        !phone || phone.length > 20
    ) {
        return res.status(400).send(
            "Enter a valid name, email, and phone number."
        );
    }

    if (
        !make || make.length > 50 ||
        !model || model.length > 50 ||
        !Number.isInteger(year) ||
        year < 1886 || year > 9999 ||
        !services.includes(issue) ||
        !description ||
        !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(dropoff)
    ) {
        return res.status(400).send(
            "Enter valid vehicle and repair details."
        );
    }

    const photoPath = req.file ? `/test-uploads/${randomUUID()}` : null;
    let client;

    try {
        client = await pool.connect();
        await client.query("BEGIN");

        // Connect the vehicle to the logged in customer
        let customerId;

if (req.session.user?.role === "customer") {
    // Customer submissions belong to their signed in account
    customerId = req.session.user.id;
} else {
    // Guest submissions remain separate from registered accounts
    const guest = await client.query(
        `INSERT INTO customers (name, email, phone, is_guest)
         VALUES ($1, $2, $3, TRUE)
         RETURNING customer_id`,
        [name, email, phone]
    );

    customerId = guest.rows[0].customer_id;
}

        const vehicle = await client.query(
            `INSERT INTO vehicles (customer_id, make, model, year)
             VALUES ($1, $2, $3, $4)
             RETURNING vehicle_id`,
            [customerId, make, model, year]
        );

        await client.query(
            `INSERT INTO repair_requests
                (vehicle_id, issue, description, dropoff_time, status, urgent, photo_path)
             VALUES ($1, $2, $3, $4::timestamp, 'pending', $5, $6)`,
            [
                vehicle.rows[0].vehicle_id,
                issue,
                description,
                dropoff,
                urgent,
                photoPath
            ]
        );

        await client.query("COMMIT");

        return res.redirect(303, "/confirmation");

    } catch (err) {
        if (client) {
            await client.query("ROLLBACK").catch(() => {});
        }

        if (err.code === "22007" || err.code === "22008") {
            return res.status(400).send(
                "Enter a valid drop-off date and time."
            );
        }

        console.error("Repair request failed:", err.message);

        return res.status(500).send(
            "Unable to save the repair request. Please try again."
        );

    } finally {
        client?.release();
    }
});

// Simply renders our vehicles table
app.get("/db/db_test", (req, res) => {
    res.render("db_test");
});

// Our actual API endpoint that makes the SQL query
app.get("/api/db_test", async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT * FROM vehicles
        `);

        res.json(result.rows);

    } catch (err) {
        console.log(err);
    }
});

// Checks database connection
app.get("/db/health", async (req, res) => {
    try {
        const result = await pool.query("SELECT 1 AS ok");

        res.json({
            status: "ok",
            database: result.rows[0].ok === 1
        });

    } catch (err) {
        console.error("Health check failed:", err.message);

        res.status(500).json({
            status: "error",
            message: err.message
        });
    }
});

// End the login session
app.post("/logout", (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error("Logout failed:", err.message);

            return res.status(500).send(
                "Unable to log out. Please try again."
            );
        }

        res.clearCookie("shop.sid", {
            path: "/",
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production"
        });

        return res.redirect("/login");
    });
});

// Customer repair requests
app.get("/my-requests", requireRole("customer"), async (req, res) => {
    try {
        const { rows } = await pool.query(
            `SELECT
                r.request_id,
                r.issue,
                r.description,
                r.status,
                r.urgent,
                TO_CHAR(r.dropoff_time, 'Mon DD, YYYY at HH12:MI AM') AS dropoff,
                v.year,
                v.make,
                v.model
             FROM repair_requests AS r
             JOIN vehicles AS v ON v.vehicle_id = r.vehicle_id
             WHERE v.customer_id = $1
             ORDER BY r.request_id ASC`,
            [req.session.user.id]
        );

        return res.render("my-requests", { requests: rows });

    } catch (err) {
        console.error("Could not load repair requests:", err.message);

        return res.status(500).send(
            "Unable to load your repair requests."
        );
    }
});

// Password reset functionality
require("./utils/passwordReset")(app, pool);

// Page not found
app.use((req, res) => {
    res.status(404).render("404");
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
