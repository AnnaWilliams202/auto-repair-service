const bcrypt = require("bcrypt");
const { createHash, randomBytes } = require("node:crypto");
const { sendEmail } = require("./emailService");

const tokenPattern = /^[a-f0-9]{64}$/;

function hashToken(token) {
    return createHash("sha256").update(token).digest("hex");
}

module.exports = function registerPasswordReset(app, pool) {
    function render(res, view, locals = {}, status = 200) {
        res.set("Cache-Control", "no-store");
        res.set("Referrer-Policy", "no-referrer");
        return res.status(status).render(view, locals);
    }

    function invalidLink(res) {
        return render(res, "reset-password", {
            token: "",
            error: "This reset link is invalid, has expired, or was already used."
        }, 400);
    }

    app.get("/forgot-password", (req, res) => {
        return render(res, "forgot-password");
    });

    app.post("/forgot-password", async (req, res) => {
        const email = typeof req.body?.email === "string"
            ? req.body.email.trim().toLowerCase()
            : "";

        if (email.length > 255 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return render(res, "forgot-password", {
                error: "Enter a valid email address."
            }, 400);
        }

        try {
            const baseUrl = new URL(process.env.PASSWORD_RESET_BASE_URL);
            if (
                !["http:", "https:"].includes(baseUrl.protocol) ||
                (process.env.NODE_ENV === "production" && baseUrl.protocol !== "https:")
            ) {
                throw new Error("Set PASSWORD_RESET_BASE_URL to the site origin.");
            }

            const token = randomBytes(32).toString("hex");

            const { rows } = await pool.query(
                `INSERT INTO customer_password_resets
                    (customer_id, token_hash, expires_at)
                 SELECT c.customer_id, $2, CURRENT_TIMESTAMP + INTERVAL '30 minutes'
                 FROM customers c
                 JOIN customer_credentials cc USING (customer_id)
                 WHERE c.email = $1
                 ON CONFLICT (customer_id) DO UPDATE
                 SET token_hash = EXCLUDED.token_hash,
                     requested_at = EXCLUDED.requested_at,
                     expires_at = EXCLUDED.expires_at
                 WHERE customer_password_resets.requested_at
                     <= CURRENT_TIMESTAMP - INTERVAL '1 minute'
                 RETURNING customer_id`,
                [email, hashToken(token)]
            );

            if (rows.length > 0) {
                const url = new URL("/reset-password", baseUrl);
                url.searchParams.set("token", token);

                void sendEmail({
                    to: email,
                    subject: "Reset your Auto Repair Service password",
                    text: `Use this link within 30 minutes to reset your password:\n${url}\n\nIf you did not request a reset, you can ignore this email.`
                }).catch(() => {
                    console.error("Password reset email delivery failed.");
                });
            }
        } catch {
            console.error("Unable to start customer password reset.");
        }

        return render(res, "forgot-password", { submitted: true });
    });

    app.get("/reset-password", (req, res) => {
        const token = typeof req.query.token === "string" ? req.query.token : "";

        if (!tokenPattern.test(token)) {
            return invalidLink(res);
        }

        return render(res, "reset-password", { token });
    });

    app.post("/reset-password", async (req, res) => {
        const { token, password, confirmPassword } = req.body || {};

        if (typeof token !== "string" || !tokenPattern.test(token)) {
            return invalidLink(res);
        }

        if (
            typeof password !== "string" ||
            password.length < 12 ||
            Buffer.byteLength(password, "utf8") > 72 ||
            password !== confirmPassword
        ) {
            return render(res, "reset-password", {
                token,
                error: "Enter matching passwords with at least 12 characters and at most 72 bytes."
            }, 400);
        }

        try {
            const tokenHash = hashToken(token);
            const active = await pool.query(
                `SELECT 1
                 FROM customer_password_resets
                 WHERE token_hash = $1 AND expires_at > CURRENT_TIMESTAMP`,
                [tokenHash]
            );

            if (active.rowCount === 0) {
                return invalidLink(res);
            }

            const passwordHash = await bcrypt.hash(password, 12);
            const updated = await pool.query(
                `WITH consumed AS (
                     DELETE FROM customer_password_resets
                     WHERE token_hash = $1 AND expires_at > CURRENT_TIMESTAMP
                     RETURNING customer_id
                 )
                 UPDATE customer_credentials cc
                 SET password_hash = $2
                 FROM consumed
                 WHERE cc.customer_id = consumed.customer_id`,
                [tokenHash, passwordHash]
            );

            if (updated.rowCount === 0) {
                return invalidLink(res);
            }

            return res.redirect(303, "/login?reset=1");
        } catch {
            console.error("Unable to finish customer password reset.");
            return render(res, "reset-password", {
                token,
                error: "Unable to reset your password. Try again."
            }, 500);
        }
    });
};
