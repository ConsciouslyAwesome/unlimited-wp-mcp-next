# Native command workflow

Use run_wp_cli (cli_run on native connectors) with `help` to discover native
commands; no shell is invoked. Guarded read-only SQL can run without browser
approval when the native classifier and database guard permit it. Other commands
that require approval return a fresh state preview. Approved administrator bypass
or remembered SQL applies only within its existing eligible scope. Protected
options, identity/audit tables and file safeguards remain enforced. Prefer native
WordPress commands to raw SQL. Review destructive snapshots. Set detach before
requesting approval for long commands; changing it invalidates approval. Poll
operation_receipt for queued/started/completed/failed state. Never retry an
uncertain mutation or consumed approval automatically.
