CREATE TABLE IF NOT EXISTS upload_sessions (
 user_id TEXT NOT NULL, upload_hash TEXT NOT NULL, site_id TEXT NOT NULL,
 canonical_url TEXT NOT NULL, credential_id TEXT NOT NULL, expires_at INTEGER NOT NULL,
 PRIMARY KEY(user_id,upload_hash)
);
