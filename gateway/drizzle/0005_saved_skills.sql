CREATE TABLE IF NOT EXISTS saved_skills (
 user_id TEXT NOT NULL, name TEXT NOT NULL, description TEXT NOT NULL,
 payload_ciphertext TEXT NOT NULL, payload_iv TEXT NOT NULL, updated_at INTEGER NOT NULL,
 PRIMARY KEY(user_id,name)
);
