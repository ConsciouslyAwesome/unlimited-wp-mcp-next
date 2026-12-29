# Independent next-generation multi-site gateway

Local 2.0.1 interface pass: discovery advertises the pinned README's 26 names,
the native code-snippet handler and Unlimited operation receipts (28 core tools),
four retained extensions, four fleet/approval workflow adapters and four historically verified media, skill and audit adapters (40 total).
The 53 native WordPress descriptors remain internal; old calls with `site` still
work as hidden aliases. New calls use `site_url`; after local browser approval,
repeat the identical public call. See `../MCP-PARITY.md` for evidence boundaries,
closed-service gaps and the new local-only `0001_interface_compat.sql` migration.

Local 2.0.1 source only. No production credentials or registrations are copied.
There are no production registry seeds. Example entries exist only in test
fixtures. Migration 0003 removes untouched, unauthorized legacy examples; records
with authorization state or changed identity require operator review.

Adapted from the existing Unlimited multi-site gateway. Authentication, encrypted
per-user/site/grant credentials, OAuth/PKCE, exact-argument approval scoping and
audit diagnostics remain independent of WPVibe. Endpoints exclusively use the
next-generation WordPress namespace. Tests mock all WordPress HTTP requests.

Run `npm test` with Node 22.13+ (node:sqlite). The private hosting platform must
supply authenticated user identity. A separately authorized production redeploy
must retain its existing Site identity, D1 binding/data and OAuth encryption key;
apply additive migrations 0001, 0002, 0004, 0005 and 0006 to that same database after backup.
Review conditional legacy cleanup 0003 separately. Fresh isolated test
environments use a distinct database and encryption key.
No deployment is authorized by this source preparation.


## Fleet update and approval recovery

Call `show_fleet_dashboard` for current update inventory, or pass a job ID for
durable progress. Call `start_fleet_job` with explicit registered site URLs and
steps (plugin_update, theme_update, core_update); inspect the returned plan,
then confirm with `plan_id` and `confirm: true`. Each update uses the existing
exact native browser approval and detached job, with receipt and independent
version checks. No automatic replay following an uncertain dispatch; manual
owner review acknowledges uncertainty without claiming success. A failed site
halts its remaining steps. Native core database/checksum follow-up is separate.

`check_approval_status` and `show_approval_panel` accept the returned `op_id`
and resolve only the current user's matching site/grant scope. Pending approval
links use the existing native browser flow. An approved non-fleet call must be
repeated identically; status checks do not execute it. Receipts provide outcome
evidence, not arbitrary historical output. The exact hosted WPVibe schemas are
unavailable.

The existing Worker wrapper must invoke its `scheduled` handler recurrently
(e.g. a supported one-minute scheduler) against the same D1 binding; native
WordPress handoff must also work (early HTTP response, one-time loopback,
inline fallback; cron is optional). Initial waitUntil is not a replacement
for that scheduler. Verify both in isolated staging before claiming unattended
fleet operation. Migration 0004 is additive and has only been tested locally.

## Historically verified media, skill and audit workflows

The July 1, 2026 upstream upload announcement and September/October 2026
published material establish local image submission, saved instructions and
page-audit workflows before the pinned October 14 baseline.

- `request_upload` returns the selected WordPress installation's local
  authenticated browser link. The user selects up to five images and submits
  them directly at WordPress. `check_upload` reports attachment IDs and URLs
  already installed; do not call URL import again. This independent browser
  approach does not send private files through the gateway or expose a public
  staging URL. Native upload permission, CSRF nonce, active OAuth grant,
  one-use session claim, existing media/SVG validation and uncertainty
  reporting are preserved. The matched updated WordPress component is required.
- `save_skill` creates, updates or deletes an owner-scoped reusable skill;
  body/resources use the existing gateway encryption key. Built-in names
  cannot be replaced. `load_skill` supports listing, query and named resource
  retrieval across the owner's registered sites.
- `audit_page` calls Google PageSpeed Insights directly for a public,
  scoped registered-site page; optional independently owned
  `PAGESPEED_API_KEY` is supplied by the operator, never WPVibe. Service limits
  apply. URLs containing credentials, query strings or foreign destinations
  are refused, scores are never fabricated. No proprietary UI or cached
  hosted response contract is assumed.

Additive migrations 0005/0006 require the same staging D1 backup and recovery
gate. Live browser upload, PageSpeed provider and unattended scheduler
acceptance are still required.
