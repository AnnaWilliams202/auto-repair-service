CREATE TABLE IF NOT EXISTS customer_password_resets (
    customer_id INTEGER PRIMARY KEY
        REFERENCES customers(customer_id) ON DELETE CASCADE,
    token_hash TEXT NOT NULL UNIQUE,
    requested_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMPTZ NOT NULL
);
