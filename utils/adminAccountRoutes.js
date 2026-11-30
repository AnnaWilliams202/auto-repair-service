const bcrypt = require("bcrypt");
const { randomBytes } = require("node:crypto");

const roles = new Map([
    ["customer", { profile: "customers", credentials: "customer_credentials", id: "customer_id" }],
    ["mechanic", { profile: "mechanics", credentials: "mechanic_credentials", id: "mechanic_id" }],
    ["admin", { profile: "admin", credentials: "admin_credentials", id: "admin_id" }]
]);

async function validateAccountSession(req, res, next, pool) {
    const user = req.session.user;
    if (!user) return next();

    const role = roles.get(user.role);
    try {
        if (role) {
            const { rowCount } = await pool.query(
                `SELECT 1 FROM ${role.credentials} WHERE ${role.id} = $1`, [user.id]
            );
            if (rowCount > 0) return next();
        }

        return req.session.destroy((err) => {
            if (err) return next(err);
            res.clearCookie("shop.sid");
            return res.redirect("/login");
        });
    } catch (err) {
        return next(err);
    }
}

async function loadAdminAccounts(req, pool) {
    req.session.adminAccountToken ??= randomBytes(32).toString("hex");
    const { rows } = await pool.query(`
        SELECT c.customer_id AS id, c.name, c.email, cc.username, 'customer' AS role
        FROM customers c JOIN customer_credentials cc USING (customer_id)
        UNION ALL
        SELECT m.mechanic_id, m.name, m.email, mc.username, 'mechanic'
        FROM mechanics m JOIN mechanic_credentials mc USING (mechanic_id)
        UNION ALL
        SELECT ac.admin_id, ac.username, NULL, ac.username, 'admin'
        FROM admin_credentials ac
        ORDER BY role, username
    `);
    return { accounts: rows, adminAccountToken: req.session.adminAccountToken };
}

function registerAdminAccountRoutes(app, pool, requireRole) {
    const adminOnly = requireRole("admin");

    function checkFormToken(req, res, next) {
        if (!req.session.adminAccountToken ||
            req.body?.formToken !== req.session.adminAccountToken) {
            return res.status(403).send("Reload the admin dashboard and try again.");
        }
        return next();
    }

    app.post("/admin/accounts", adminOnly, checkFormToken, async (req, res, next) => {
        const body = req.body || {};
        const field = (key) => typeof body[key] === "string" ? body[key].trim() : "";
        const role = roles.get(field("role"));
        const username = field("username");
        const name = field("name");
        const email = field("email").toLowerCase();
        const phone = field("phone");
        const password = typeof body.password === "string" ? body.password : "";
        const isAdmin = field("role") === "admin";

        if (!role || !username || username.length > 100 ||
            password.length < 12 || Buffer.byteLength(password, "utf8") > 72 ||
            (!isAdmin && (!name || name.length > 100 || phone.length > 20 ||
                email.length > 255 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)))) {
            return res.status(400).send("Enter a valid role, username, and password. For customers and mechanics, enter a name and valid email.");
        }

        let client;
        try {
            const hash = await bcrypt.hash(password, 12);
            client = await pool.connect();
            await client.query("BEGIN");
            const profile = isAdmin
                ? await client.query("INSERT INTO admin DEFAULT VALUES RETURNING admin_id")
                : await client.query(
                    `INSERT INTO ${role.profile} (name, email, phone)
                     VALUES ($1, $2, $3) RETURNING ${role.id}`,
                    [name, email, phone || null]
                );
            await client.query(
                `INSERT INTO ${role.credentials} (${role.id}, username, password_hash, creation_date)
                 VALUES ($1, $2, $3, CURRENT_TIMESTAMP)`,
                [profile.rows[0][role.id], username, hash]
            );
            await client.query("COMMIT");
            return res.redirect(303, "/admin#accounts");
        } catch (err) {
            if (client) await client.query("ROLLBACK").catch(() => {});
            if (err.code === "23505") {
                return res.status(409).send("That username or email is already used for this account type.");
            }
            return next(err);
        } finally {
            client?.release();
        }
    });

    app.post("/admin/accounts/:role/:id/remove", adminOnly, checkFormToken, async (req, res, next) => {
        const role = roles.get(req.params.role);
        const id = Number(req.params.id);
        if (!role || !/^\d+$/.test(req.params.id) || id < 1 || id > 2147483647) {
            return res.status(400).send("Invalid account.");
        }

        if (req.params.role === "admin" && id === req.session.user.id) {
            return res.status(409).send("You cannot remove your own administrator account.");
        }

        let client;
        try {
            client = await pool.connect();
            await client.query("BEGIN");
            if (req.params.role === "admin") {
                await client.query("LOCK TABLE admin_credentials IN SHARE ROW EXCLUSIVE MODE");
                const actor = await client.query(
                    "SELECT 1 FROM admin_credentials WHERE admin_id = $1", [req.session.user.id]
                );
                if (actor.rowCount === 0) {
                    await client.query("ROLLBACK");
                    return res.status(403).send("Your administrator account is no longer active.");
                }
            }
            const removed = await client.query(
                `DELETE FROM ${role.credentials} WHERE ${role.id} = $1`,
                [id]
            );
            if (req.params.role === "customer") {
                await client.query("DELETE FROM customer_password_resets WHERE customer_id = $1", [id]);
            }
            await client.query("COMMIT");
            if (removed.rowCount === 0) return res.status(404).send("Account not found.");
            return res.redirect(303, "/admin#accounts");
        } catch (err) {
            if (client) await client.query("ROLLBACK").catch(() => {});
            return next(err);
        } finally {
            client?.release();
        }
    });
}

module.exports = { validateAccountSession, loadAdminAccounts, registerAdminAccountRoutes };

