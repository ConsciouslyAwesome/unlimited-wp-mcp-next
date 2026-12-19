-- Independent fleet plans, immutable per-site grant snapshots and durable step state.
CREATE TABLE IF NOT EXISTS fleet_jobs (
 job_id TEXT PRIMARY KEY, user_id TEXT NOT NULL, plan_json TEXT NOT NULL,
 created_at INTEGER NOT NULL, confirmed_at INTEGER, status TEXT NOT NULL, last_tick_at INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS fleet_jobs_owner ON fleet_jobs(user_id,status);
CREATE TABLE IF NOT EXISTS fleet_steps (
 job_id TEXT NOT NULL, ordinal INTEGER NOT NULL, site_id TEXT NOT NULL,
 status TEXT NOT NULL, approval_ciphertext TEXT, approval_iv TEXT, detail TEXT, updated_at INTEGER NOT NULL, dispatched_at INTEGER,
 PRIMARY KEY(job_id,ordinal)
);
CREATE INDEX IF NOT EXISTS fleet_steps_work ON fleet_steps(status,updated_at);
CREATE TABLE IF NOT EXISTS fleet_locks (
 user_id TEXT NOT NULL, site_id TEXT NOT NULL, job_id TEXT NOT NULL,
 PRIMARY KEY(user_id,site_id)
);
