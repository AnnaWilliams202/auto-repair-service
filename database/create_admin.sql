BEGIN;

-- Serialize admin credential writes while creating or updating this account.
LOCK TABLE admin_credentials IN SHARE ROW EXCLUSIVE MODE;

DO $bootstrap$
DECLARE
    new_admin_id INTEGER;
    admin_password_hash CONSTANT TEXT := '$2b$12$WuRmP43rNgFC6OCC24WvX.pQDozMnDHN95uOMX8uGkVJoaCdPwtlq';
BEGIN
    UPDATE admin_credentials
    SET password_hash = admin_password_hash
    WHERE username = 'admin';

    IF NOT FOUND THEN
        INSERT INTO admin DEFAULT VALUES
        RETURNING admin_id INTO new_admin_id;

        INSERT INTO admin_credentials
            (admin_id, username, password_hash, creation_date)
        VALUES
            (new_admin_id, 'admin', admin_password_hash, CURRENT_TIMESTAMP);
    END IF;
END;
$bootstrap$;

COMMIT;

