BEGIN;

ALTER TABLE customers
ADD COLUMN IF NOT EXISTS is_guest BOOLEAN NOT NULL DEFAULT FALSE;

ALTER TABLE customers
DROP CONSTRAINT IF EXISTS customers_email_key;

CREATE UNIQUE INDEX IF NOT EXISTS customers_account_email_unique
ON customers (email)
WHERE is_guest = FALSE;

COMMIT;