# MCP interface compatibility: local 2.0.1

**Dec 29, ~5:03 a.m. ET — public DNS now resolves.** Cloudflare and Google DNS-over-HTTPS returned the same A record for Buddy Test (status 0). Independent query-form WordPress REST index on the exact `/blog` site returned 200 JSON with its Unlimited namespace; pretty `/blog/wp-json/` returned 503 from the cloud terminal and direct socket name resolution failed locally. Actual gateway OAuth exchange is not reverified; no new authorization or state mutation. See PROJECT_STATE.md.

**Dec 28, 8:33 p.m. ET — disposable hosted OAuth diagnostic result.** One fresh authorization reproduced token exchange failure. Exact retained warning `oauth_exchange_failure`, category `non_json`, HTTP `530` at 01:18:12.566 UTC Dec 29. Both Cloudflare and Google public DNS returned NXDOMAIN for Buddy Test A lookup, parent NS AUSA Corp. This narrows actual hosted OAuth admission to DNS/origin resolution; exact 1xxx response not collected and no code defect established. Prior Worker `83d92ce9` restored and verified without changing existing production/staging, D1 binding or cron; no retry of consumed flow. Owner DNS inspection required before new admission. See PROJECT_STATE.md.

**Dec 28, 6:35 p.m. ET — diagnostic prepared for isolated hosted OAuth.** Eight targeted Node offline cases independently passed (success, transport, redirect, non-JSON, HTTP failure, OAuth rejections); no synthetic credential canary in logs, one-use and no-redirect safeguards preserved. Only token-exchange failure category and available numeric HTTP status may be logged. Pinned Wrangler dry run passed with exact disposable D1 binding, cron off; diagnostic Worker SHA-256 `8d71092f9e41636a68718e3d787a7620d14387358542f78d0e0654edd0aaf5d3`, not deployed. Actual cause and hosted OAuth remain unverified. Owner approved the temporary diagnostic at 7:19 p.m. ET. As of 7:26 p.m., exact artifact and rollback `83d92ce9` reverified; dashboard upload failed, no deployment. Await owner paste, verify staged source before deployment, perform one fresh authorization and restore prior version. Original runtime, earlier staging and production unchanged; see PROJECT_STATE.md.

**Dec 28, 5:17 p.m. ET — isolated OAuth log correlation.** Buddy Test access log shows preflight 200, authorization GET 200 and POST 302 at 22:02:38 UTC; the supplied log contains no matching token POST. Retained disposable Worker callback invocation at 22:02:39.746 UTC reports status 200 (handled failure page), outcome ok, wall time 737 ms, CPU 7 ms, but no downstream token response; traces disabled. This does not establish a specific hosting block or implementation defect. Await same-site error log; if uninformative, a narrowly redacted test-only failure classification (status and finite category, no secrets) is the next diagnostic for baseline OAuth. Actual authenticated WordPress connection remains unverified. No other site changes. See PROJECT_STATE.md.

**Dec 28, 5:05 p.m. ET — isolated hosted connection (M1/M2), partial / token exchange unverified.** Matching candidate activated on separate Buddy Test. Trusted HTTPS REST index and exact nonce preflight passed (WordPress 7.2, MCP Next 2.0.1); registration succeeded in disposable feasibility gateway. First authorization state expired/mismatched; fresh authorization returned to gateway, then token exchange failed, independently observed as `not_connected` / `failing/token_exchange_failed`. Source callback consumes one-use flow before POST; implementation currently does not retain upstream failure detail. One inert credential-free cloud-terminal POST returned HTTP 503 text/plain, while REST index GET returned HTTP 200 JSON; origin of 503 and original Worker response unverified. Do not replay consumed flow or infer an implementation defect. Next evidence: site-specific token POST access-log status at 22:02:39 UTC; actual authenticated site_info, approval/receipt and live scheduling/fleet remain pending. No production or existing staging changes. See PROJECT_STATE.md.

**Dec 28 — isolated WordPress package readiness (M1/M2/M4, not hosted acceptance).** Owner approved one new separate no-cost fixture; Work reported 112 candidate WordPress files byte-matching Git at `559ea28`; DOT separately verified ZIP SHA-256 `6b6c65342f5d2c8f2ac0f12e68dd12fa2dba2100143df87ccb72315815a1a6c9` and ZIP integrity. Inert synthetic update versions and control prepared; actual hosted update, approval, receipt, scheduling and live fleet capacity remain unverified. Owner-provided DirectAdmin endpoint could not be opened by the cloud browser (HTTP/2 protocol error); no alternate authorized hosting access established. No WordPress or gateway write, no existing site change. See PROJECT_STATE.md.

**Dec 28 — native unattended scheduler invocation passed.** Cloudflare Cron Events recorded successful `* * * * *` runs at 20:00:12 and 20:01:12 UTC (5.498 and 5.386 ms CPU). The exact test trigger was removed/saved, and absence verified. Active configured Worker `83d92ce9` retained D1 and rollback versions; independent before/after counts for sites, connections, jobs, steps and locks remained zero. This proves host delivery of `scheduled()` on the empty disposable registry only; live approved WordPress jobs, cross-account isolation and multi-site capacity remain unverified. See PROJECT_STATE.md.

**Dec 28 — isolated authenticated hosted Work connector.** Private Site v1 (`fe20e02d`) forwards authenticated signed identity to the exact configured disposable Worker. Work discovered 40 tools and authenticated `list_sites({})` returned `[]`, `isError:false`; both unsigned and forged identity Site calls and direct unsigned/forged Worker calls were rejected 401. D1 counts were zero for sites, connections, jobs, steps and locks before enabling the one-minute temporary Cron. Provider event proof pending. No ordinary ChatGPT, cross-account or real hosted WordPress acceptance implied. No connected existing sites or production changes. See PROJECT_STATE.md.

**Dec 28 — Disposable Cloudflare deployment verified.** The exact `559ea28` feasibility bundle was independently rehashed from saved Worker version `452453b6` (196479 bytes; SHA-256 `b16e9b782c6fbb677a4783c046a23e1afb83f238fc84457695c3b62682efcc3a`) and promoted to 100% on the disposable Buddy Worker. D1 binding and prior rollback version `95ce1a90` retained; cron disabled. An unsigned public request returned HTTP 503, empty body, `Cache-Control: no-store` before key configuration. Live identity, hosted authentication/account isolation, approvals/receipts, scheduling and multi-site capacity remain unverified. See PROJECT_STATE.md.

**Dec 20 — Isolated Cloudflare feasibility.** Four offline checks passed with the unchanged `559ea28` gateway modules behind a Sites identity wrapper, including synthetic approval and receipt recovery. Native D1 Time Travel restored a synthetic row on the same disposable database. These results do not establish live identity forwarding, ordinary Plus isolation, hosted approval/receipt or cron execution, multi-site load, or recovery of the existing Sites deployment. The disposable Worker contains only stock code and the private Sites entry point is unpublished.

**Dec 20 — Fleet planning.** Offline four-site core planning used 33 database calls with current tokens and 45 with all tokens refreshed. Only the planner uses the combined lookup. The [fleet regression](gateway/tests/fleet.test.mjs) verifies that disabling a site during refresh stops the offer read. Multi-kind and larger plans can still exceed capacity. Dispatch and hosted scheduling remain separate gaps.

**Dec 20, 1:25 p.m. ET — Ordinary ChatGPT skill catalog passed.** The owner ran a read-only `load_skill` catalog request through **Unlimited WP MCP Next — Staging** on the existing Divi Staging connection. The valid `skills` array contained four built-ins including CLI guidance and zero user-saved entries. No errors, reconnections or changes occurred. Ordinary ChatGPT persistence and isolation for saved skills remain unverified.

**Dec 19 — Individual approval receipts.** The [offline gateway regression](gateway/tests/fleet.test.mjs) verified that two polls preserved the completed receipt, scope and timestamps without redispatch. The Dec 13 staging receipt ID could not be recovered from saved artifacts. Ordinary ChatGPT positive receipt retrieval remains unverified.

**Dec 15 client acceptance:** The owner independently verified that ordinary ChatGPT staging `list_sites` returned only Divi Staging, then that fresh `site_info` reached the exact staging URL and returned WordPress 7.2, PHP 8.3.37 and plugin 2.0.1. Read-only CLI guidance through `load_skill` passed with the same existing connection. No reconnection or changes occurred. A syntactically valid, unused approval ID was rejected in ordinary ChatGPT as `Unknown operation` (`-32602`) without receipt or approval link. Read-only fleet inventory from ordinary ChatGPT returned only the exact staging URL, with no reported updates or jobs and no truncation. Guarded ordinary-client SQL reached native staging: the constant `SELECT 1 AS uwnext_acceptance` returned one row as tier `read` with exit 0, empty stderr, and no approval or mutation. The exact ordinary-client two-synthetic-slug preview was submitted once; the tool response was truncated and the accessible conversation history and gateway logs did not recover it. Explicit preview is **unverified, not failed**; do not resubmit it. Positive receipt, reconnect, nonempty or multi-site fleet behavior and hosted execution remain separate. See [PROJECT_STATE.md](PROJECT_STATE.md).

Authoritative baseline: GPL WPVibe **1.20.5**, commit
`62bc77ccd1c15faf766f527a7935fe32f1b227d3`, especially its README MCP table and
`includes/class-wpvibe-rest.php`. Its hosted Worker/catalog is absent. The current
connected WPVibe catalog mentions later releases and was **not** used as a schema
baseline. This pass restores verifiable functional compatibility; it does not
claim an exact reconstruction of closed descriptions or MCP JSON schemas.

## 1. Exact verified matches

All **26 public names** in the pinned README are advertised. `connect_site`,
`list_sites`, and `remove_site` retain their existing Unlimited implementation.
There are **zero fully verified hosted MCP contracts**: the evidence does not
contain the hosted descriptions, complete input schemas, annotations or wrappers.
No complete contract is labelled an exact match.

The argument types, required markers, declared defaults, enums and patterns for
source-backed tools come from a reproducible, read-only extraction of the pinned
PHP route registrations. This is REST argument evidence, not a hosted MCP dump.
`gateway/src/baseline-routes.generated.js` contains that extraction; the generator
does not run any handler. Per-tool field matches appear in `MCP-PARITY.json`.

## 2. Adapters implemented

- `run_wp_cli` → `cli_run`.
- `read_file`, `write_file`, `edit_file`, `delete_file`, `list_files`,
  `search_files`, `get_file_outline` → corresponding internal `file_*` handlers.
- `discover_abilities`, `get_ability_info`, `run_ability` → `abilities`,
  `ability_info`, `ability_run`.
- `get_preview_url`, `publish_draft_theme` → `draft_theme_preview`,
  `draft_theme_publish`.
- `rest_api` → the appropriate existing REST read/write handler. Verified plugin
  routes such as `/wpvibe/v1/content/edit` translate to private Unlimited handlers,
  including builder routes; the vendor namespace is never used as a destination.
- `get_page_html` → existing server-rendered `rendered_html`.
- Existing names `site_info`, `create_draft_theme`, `delete_draft_theme`,
  `create_classic_theme`, `navigate`, `upload_media`, `search_images`, and
  `load_skill` retain their native implementations behind the URL envelope.
- `code_snippet` is retained based on the pinned PHP handler. Its advertisement
  as an MCP tool is not established by the README table. `operation_receipt`
  remains an explicitly identified Unlimited extension.

The resulting gateway advertises **28 tools**. Old Unlimited names remain callable
with their existing schemas as hidden aliases; they no longer replace compatible
names in discovery. Public calls use `site_url`, resolved only against the caller's
existing registry, instead of requiring an alias or internal site ID.

Public callers need not supply an internal `approval_id`. An encrypted pending
approval reference binds the existing native approval to the same user, site,
grant, native handler and canonical arguments. After approving in WordPress, repeat
the same public call. No call automatically retries. A conclusive pre-execution
`approval_invalid` response preserves the pending scope; uncertain outcomes leave
one-use execution protection intact. The existing native gate authorizes writes.

## 3. Closed-service behavior not reproduced

Exact descriptions, wrapper schemas and output formatting cannot be recovered
from the available GPL material. Descriptions are plainly reconstructed from
verified functionality. Hosted JavaScript rendering, selector extraction, browser
navigation UX, skill search/sub-resources/feed, Unsplash-specific search, file
read cache/formatting wrappers and hosted approval-panel/status UI are not claimed
as reproduced. Their underlying native functionality remains available where it
exists. No fleet, upload-session, quota-reset or other tools from the current live
service are added without pinned evidence.

## 4. Remaining schema and result differences

- `rest_api`: documented HTTP verbs, with native `path` and structured
  `parameters`. Hosted `route`, JSON-string `body`, query/field selection and
  truncation fields are unverified and were not inferred.
- Abilities: native `name` and `input`; hosted `ability_name`, hint flags and
  `input_json` are unverified and were not inferred.
- `get_page_html`: native optional `path`, server-rendered `{html,url}` result.
  Hosted `url`, `selector`, `max_length` and browser execution are not inferred.
- `search_images`: existing independent provider's `query`, `page`, `limit`.
  `load_skill`: existing required `name` enum for four local workflows. Their
  optional `site_url` is needed when multiple connected sites make routing
  ambiguous; no hidden default site is selected.
- All tools: hosted description text, MCP required/default policy, numeric
  distinctions, annotations, `additionalProperties`, target-field requirement
  and response wrappers are unavailable. Source-backed field evidence is tracked
  individually in the JSON report. Native safety limits and validators still
  apply even when the raw PHP registration has fewer bounds.
- Receipts, security errors, approval URLs and safe diagnostic metadata remain
  Unlimited-shaped. No native response is reformatted to impersonate an unknown
  hosted response.

## Focused local verification

`node --test gateway/tests/compatibility.test.mjs` checks discovery, source-backed
fields, defaults/enums, translations, URL isolation, aliases, output preservation,
encrypted approval handoff and parameter injection. The existing gateway catalog
checks are updated to the compatible public surface. Read-only baseline extraction
and report checks verify provenance and detect drift.

The new `0001_interface_compat.sql` migration adds encrypted pending references to
the **existing** D1 database binding. It has only run in disposable in-memory test
databases. No deployment, hosted migration, live WordPress test, new Site/database,
plugin publication, release or unrelated WordPress behavior change was performed.


## Image/skill follow-up

The image and skill interface details above are superseded by
`IMAGE-SKILL-PARITY.md`: public image calls now use `query`, `count`, `orientation`;
skill calls use optional `name`, `query`, `resource` or no arguments for the local
catalog. Existing optional `site_url` targeting is preserved. Native aliases
with `site` still use their original handlers. The pinned hosted schemas and
proprietary skill library remain unavailable; no exact hosted-match claim is made.

## December 11 core completion reconciliation

The exact PR #6 parent gateway passes all 129 existing local gateway tests, including all 26 documented public names, 28 core compatibility tools (plus four preserved historical extensions), 51 native descriptors, and the public URL envelope. The current isolated staging connector uses the native explicit-site catalog; the public interface is verified locally, not yet in fresh ordinary ChatGPT discovery. See PROJECT_STATE.md for live and exact-build evidence. The independent CLI workflow erroneously required browser approval for all SQL reads; verified staging SELECT/CTE/EXPLAIN/SHOW succeed without approval where the native guard permits. Corrected the authored guidance and generated gateway copy without changing authorization, and added a regression (130 passing gateway tests). Existing hosted-contract evidence limits are unchanged.

## December 12 — live catalog reconciliation and baseline evidence

Current connected WPVibe tool registry exposes 37 names, all 26 pinned README names included. The independent public core exposes 28 names: 27 shared with WPVibe (26 README names plus code_snippet) and operation_receipt (independent extension). Ten current WPVibe names are not advertised by the fork. Name overlap is not complete functional parity. The current catalog cannot establish historical hosted schemas or introduction dates. Official current reference: https://wpvibe.ai/docs/tools-reference/; pinned upstream changelog and REST source: https://github.com/awesomemotive/wpvibe-ai-mcp/tree/62bc77ccd1c15faf766f527a7935fe32f1b227d3.

| Additional current public name | Version evidence | Fork functional status / disposition |
| --- | --- | --- |
| code_snippet | Confirmed baseline: 1.8.0 introduction, 1.20.4 safeguards and operations; pinned REST code-snippet routes | Public adapter exists; exact hosted contract unverified. |
| start_fleet_job | Confirmed baseline workflow: 1.16.0 fleet runner receipts; 1.20.0 fleet approvals; 1.20.4 fleet self-update fix | Native detachment, receipts, individual CLI/update primitives preserved; no equivalent hosted durable multi-site orchestration established. Baseline functional gap. Do not assume every current job kind existed at baseline. |
| show_fleet_dashboard | Fleet workflow existed by baseline; exact dashboard name/UI introduction unverified | Multi-site registry and individual update checks exist; consolidated update/job dashboard not established. Review minimum independent baseline workflow, exact UI not required. |
| check_approval_status | Approval logging and execution receipt workflow existed by baseline (1.4.0, 1.16.0, pinned REST /op-receipt) | Local approvals, encrypted pending references, receipts partially equivalent; explicit hosted polling and fleet progress not established. Baseline outcome/recovery workflow requires reconciliation, not a claim of exact schema. |
| show_approval_panel | Browser approval and exact review documented by 1.8.0; inline MCP panel date unverified | Local WordPress browser approval is an independent functional path; exact inline panel optional/unverified. |
| audit_page | Current official reference and live descriptor; no dated baseline introduction established | No dedicated PageSpeed audit public tool; unresolved historical applicability. |
| request_upload | Current official reference and live descriptor; baseline URL media upload is not evidence of upload sessions | URL import implemented; local-device upload session not established. Historical applicability unresolved. |
| check_upload | Same as request_upload | Upload-session status not established. Historical applicability unresolved. |
| save_skill | Current reference and live descriptor; baseline load_skill does not establish persistent user-authored skill storage | Local read-only guidance exists, custom persistent cross-client skills not established. Historical applicability unresolved. |
| get_profile | Current account/usage interface; exact baseline availability unknown | Authenticated independent identity exists; distinct vendor billing/quota interface not required. Assess useful identity workflow separately if baseline evidence warrants. |
| use_usage_reset | Current metered-account feature; exact baseline availability unknown | Intentionally unnecessary for subscription-free design. |

No additional tool name can be confidently dated to post-1.20.5 from this evidence alone. Later plugin changes (e.g. 1.21.5 and 1.22.0 fleet search-replace protections, 1.24.0 profile live-reload toggle) do not establish when hosted tools first shipped. Do not infer later origin from absence in README. Confirmed fleet and approval workflows must be reconciled against the controlling baseline before M3/M4 closure. Unknown historical features require evidence or owner disposition; do not automatically import current product scope. No runtime changes or vendor API calls made during audit.


## December 12 — scoped fleet and approval implementation

The four confirmed workflow adapters are implemented independently. Current source discovery advertises 36 tools (28 core, four retained extensions, four new); 31 of the 37 current WPVibe names overlap with the reconciled comparator. This does not prove full historical parity. The following supersedes the open implementation status above:

| Workflow | Implemented source | Remaining evidence |
| --- | --- | --- |
| start_fleet_job | Explicit immutable version-bound plan and confirmation, plugin/theme/core update steps across selected connected sites, durable locks and native per-operation approval, dispatch and receipt reconciliation, post-update native version check | Hosted recurring scheduler, real multi-site isolated lifecycle |
| show_fleet_dashboard | Read-only consolidated native update inventory; durable owner-scoped job progress and browser status | Live public discovery and hosted progress |
| check_approval_status | Owner/site/grant-bound native receipt recovery, pending/approved/executing/terminal/uncertain outcomes | Live approval recovery and transport |
| show_approval_panel | Scoped pending WordPress browser approval link, status and repeat-original guidance; independent browser progress and uncertain review | Live ordinary-client approval UX; exact inline hosted UI unavailable |

No vendor service, quota, arbitrary raw historic result recovery, unsupported bulk deletion or unproven command-list variants added. Receipt recovery never replays mutations. Additive migration 0004 and recurring host invocation remain staging gates. All 139 local regression tests passed; existing live staging returned read-only plugin/theme update previews and core checks without offers or mutations. No matching public gateway deployment or full live lifecycle claimed.


## December 12 — further dated historical workflow evidence

Baseline is October 14, 2026 (pinned changelog 1.20.5), not date of current tool discovery. Upstream's [July 1 upload and approvals article](https://wpvibe.ai/approvals-you-can-see-wpvibe-puts-the-panel-in-the-chat/) establishes local-device image submission via inline or ordinary browser link before baseline. Upstream's [October 5 maintenance article](https://wpvibe.ai/wordpress-maintenance-tasks-ai/) describes page audit usage before baseline. The indexed upstream homepage snapshot showing September 25, 2026 content and [WPBeginner workshop clip](https://www.linkedin.com/posts/wpbeginner_use-wpvibe-to-make-ai-write-posts-in-your-activity-7488615296799293440-qD_x) corroborate persistent custom skills before baseline. The [current reference](https://wpvibe.ai/docs/tools-reference/) supplies functionality examples but cannot prove exact October 14 hosted schemas or later feature introduction dates.

| Workflow | Historical disposition | Independent equivalent and acceptance status |
| --- | --- | --- |
| request_upload / check_upload | Confirmed baseline functional workflow, July 1 | Native WordPress browser file selection with active owner/grant, WordPress nonce and upload permission; one-use claim, existing MIME and SVG sanitization, returns attachment IDs/status already installed. No external file staging or exact inline panel. Gateway fixtures and native WordPress request/poll, owner and grant scope, expiry, and rejection of a non-browser temp path verified. A genuine authenticated loopback HTTP multipart fixture on WordPress 7.2 now stores one exact synthetic image and recovers the native receipt; wrong owner/grant, wrong nonce and replay do not create another attachment. Ordinary ChatGPT staging and rendered attachment acceptance remain open. |
| save_skill | Confirmed reusable workflow before baseline | Owner-scoped encrypted body/resources; save/update/delete, catalog and query/load across registered sites. Existing built-ins retained. Source and local regression tested; live persistence acceptance pending. |
| audit_page | Confirmed page-audit workflow by Oct 5 | Independent [Google PageSpeed Insights API](https://developers.google.com/speed/docs/insights/v5/reference/pagespeedapi/runpagespeed) for connected public site URL, categories/device strategy, available scores/findings/field metrics. Optional operator-owned key, provider limits apply. Refuses credential/query/foreign URLs; exact hosted cache/refresh contract unverified. Source and mock provider tests passed; live provider acceptance pending. |
| get_profile | Vendor account identity and usage; current schema not pinned | Gateway uses independent authenticated identity and per-user registration. No vendor email or plan identity, no commercial usage field. Exact additional identity behavior unresolved if material. |
| use_usage_reset | Vendor commercial meter | Intentionally excluded. |

The public source now advertises 40 names (35 of current 37 comparator names, plus five retained independent extensions); native catalog adds two upload session descriptors (53 total). This is not proof that exactly 37 names existed on October 14. The pinned changelog also documents safe long-running execution without a functioning WP-Cron, using response detachment/one-time loopback/inline fallback; the current independent detached execution is cron-based and unattended hosted lifecycle remains unresolved. Dated evidence does not establish current bulk-delete/command-list variants or proprietary cached/inline contracts at baseline. All 145 local gateway tests pass. DPAPI-protected live logical export restored locally and all additive migrations exercised on disposable DB, but hosted restore/API and Site Git access are blocked. No hosted deployment, native browser upload, real PageSpeed run or live multi-site fleet mutation occurred. Continue remaining exact live acceptance before any release decision.


The subsequent native background fallback change reuses the pinned request-detachment mechanics (early response, protected one-time loopback, inline fallback) with the independent local exact-approval job record, eliminating reliance on a functioning WP-Cron for direct native handoff. Cron remains an optional competing delivery channel; the atomic claim prevents duplicate execution. Isolated fixture tests cover scheduling failure and loopback token replay. Hosted recurring fleet progression and real live lifecycle acceptance remain open.


Exact integrated source `9e59f63ee64ee2479ec31c4bf119130857e1e30d` passed all eight CI checks, 145 gateway regressions, native fixture inline/loopback token and replay tests, WordPress 6.9/7.2 and extracted package checks. CI source audit confirmed no active vendor domain/key dependencies and retained baseline CLI allowlist/notices. Logical staging backup passed exact local restoration and critical-table reread. Live Site is still native v4, not this candidate; hosted backup restoration, matching deployment and unattended fleet acceptance remain open. See PROJECT_STATE.md for checksums and precise environmental blockers.

## December 14 — background cleanup evidence update

The disabled local workflow proved bounded spam trashing and per-chunk approval: the first approved chunk moved 25 of 26 synthetic spam comments, leaving the last behind its own approval. A separate, exclusive WordPress 7.2 fixture using real cron removed exactly one reviewed bare synthetic page, preserved its unrelated survivor, and did not dispatch again on repeat. That first fixture retained an `uncertain` receipt. A subsequent fixture using the existing typed receipt finalizer returned a scoped `completed` result on success; injected persistence failure remained `uncertain` without replay, and a foreign grant was denied in both cases. This proves local receipt behavior only; ordinary-host writer isolation remains unverified. This is not hosted parity for post/user cleanup, and no cleanup mode was enabled on staging.

The private single-subscriber fixture now verifies native one-use queue, stock deletion, exact user/usermeta readback, preserved unrelated rows, scoped completion receipt and no replay. No public gateway lane, hosted execution, or ordinary-host writer isolation was proven.

A separate fresh WordPress 7.2 private fixture verified the queued reassignment lane: after verified backup restore, one exact approved operation removed the synthetic source user and its reviewed metadata, transferred exactly one ordinary draft and one link to the sealed recipient, and preserved other rows and term relationships. A completed receipt was scoped to the original grant; repeat cron did not dispatch again, and no HTTP/mail was attempted. This exercised fixture-only native approval/queue and typed readback, not public-gateway wiring or ordinary-host writer isolation. No live, hosting, or runtime change.

## December 12 — single-site background cleanup baseline gap

The [September 2 WPVibe 1.16 announcement](https://wpvibe.ai/wpvibe-1-16-update-every-site-from-chat-and-big-jobs-that-actually-finish/) establishes background batched cleanup and a receipt per batch by the pinned baseline. Source confirms the fork retains native cleanup CLI primitives but the hosted orchestrator is update-only. This is a confirmed functional gap; current cross-site cleanup and arbitrary command-list variants are not reliably dated and remain unresolved, not added by inference. A private read-only spam-comment preview passed 25 new synthetic checks in a 248-pass WordPress fixture run, but is neither a public tool nor executable cleanup. See PROJECT_STATE.md for provenance and the execution gate. Post and user cleanup remain unimplemented at the workflow level.

**Exact historical evidence:** WPVibe's [September 2, 2026 release announcement, “Big commands that used to time out now finish”](https://wpvibe.ai/wpvibe-1-16-update-every-site-from-chat-and-big-jobs-that-actually-finish/#:~:text=Same%20for%20bulk%20cleanup) identifies on-site background batching for spam comments, trashed posts and users, with one pollable operation receipt per chunk. The [October 14, 2026 release entry](https://wpvibe.ai/changelog/#:~:text=1.20.5%20%E2%80%94%20October%2014%2C%202026) does not introduce or re-document that hosted workflow. **Direct 1.20.5 evidence for comment cleanup:** the [pinned upstream `comment delete` help](https://github.com/awesomemotive/wpvibe-ai-mcp/blob/62bc77ccd1c15faf766f527a7935fe32f1b227d3/includes/class-wpvibe-cli.php#L607) explicitly directs the assistant to `start_fleet_job` for more than roughly 25 comments or to clear all spam, and confirms the distinction between trash and approved permanent deletion. Roughly 25 is a usage hint, not a proven exact chunk size. For trashed posts and users, the hosted workflow is evidenced by the September announcement and carry-forward is corroborated by retained pinned native handlers ([comments](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/blob/62bc77ccd1c15faf766f527a7935fe32f1b227d3/includes/cli/trait-wpvibe-cli-comment.php#L327-L365), [posts](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/blob/62bc77ccd1c15faf766f527a7935fe32f1b227d3/includes/cli/trait-wpvibe-cli-post.php#L725-L760), [users](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/blob/62bc77ccd1c15faf766f527a7935fe32f1b227d3/includes/cli/trait-wpvibe-cli-misc.php#L561-L634)), and the [receipt route](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/blob/62bc77ccd1c15faf766f527a7935fe32f1b227d3/includes/class-wpvibe-rest.php#L576-L581) and [stored outcomes](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/blob/62bc77ccd1c15faf766f527a7935fe32f1b227d3/includes/class-wpvibe-op-receipts.php#L119-L129). The [pinned native detached selector](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/blob/62bc77ccd1c15faf766f527a7935fe32f1b227d3/includes/class-wpvibe-detached-ops.php#L53-L62) covers search-replace and mutating database queries, not these deletes: neither multi-ID support nor the native receipt endpoint proves hosted cleanup orchestration. Exact private gateway schemas, thresholds, scheduling/UI, and cross-site cleanup or arbitrary command lists are not established. Keep the acceptance target behavioral: bounded batches on one site and a retrievable result per chunk with existing approval, permission and safe-retry protections intact. Reuse existing machinery; no requirement to reproduce proprietary internals.

### Current parity audit (December 12)

No other historically established missing functional outcome was identified beyond confirmed background cleanup and the unresolved hosted execution/acceptance proofs. Native browser-upload session lifecycle already has WordPress fixture coverage; genuine authenticated loopback HTTP multipart has now passed with exact stored bytes/receipt and no duplicate on replay; rendered attachment through ordinary ChatGPT and staging remain open. Saved-skill CRUD/encryption and owner scope, and provider success/failure/redirect normalization, have executable fixture coverage. No distinct noncommercial historical behavior for the vendor profile/usage reset was established. An isolated gateway upload status fixture exercised waiting, processing, expired, ready, review-required and uncertain without resubmitting or uploading. Gateway v6 is now live only on the existing staging Site; matching native WordPress, ordinary ChatGPT acceptance, proven hosted scheduling and real isolated multi-site lifecycle remain open. See the current `PROJECT_STATE.md` board instead of interpreting older dated deployment entries as live state.

### Verified local advances and outstanding acceptance

| Confirmed behavior | Verified evidence | Still open |
| --- | --- | --- |
| Single-site spam comment batching and per-chunk receipts | Default-disabled private review passed exact-scope approval, 25/25/1 synthetic chunks, partial-outcome stop and receipt recovery after restart. | Not deployed or accepted against unattended hosting. |
| Single-site selected posts/users and per-chunk receipts | Bounded native effects and scoped typed receipts tested privately; read-only snapshot/planner binds owner, site and grant, refuses the entire selection on drift and makes no writes. 24 native snapshot and 11 combined planning checks passed. | Snapshot transport remains unregistered, not a finished executable workflow. The local WordPress 7.2 revision fixture shows that native parent success alone cannot establish removal of dependent revisions. Support remains unwired; broader dependencies, hosted authorization, and external-writer protection remain unverified. |
| Unattended progression and recovery | Actual existing update handler ran locally across four fresh worker processes, one dispatch with simulated transport interruption, then durable receipt and no replay. | No verified managed host invocation of that handler on the same D1. Task scheduling, native WordPress loopback and portable host support are separate. |
| Ordinary ChatGPT gateway and matched WordPress | Existing v6 passed scoped no-write checks from DOT. The exact matching WordPress ZIP was installed on staging after verified rollback; two discriminating source files match and constant native SQL returned the expected result through the preserved connection. | Fresh signed-in ordinary ChatGPT discovery and integrated mutating acceptance remain unverified. No production change. |

These are evidence classifications, not new acceptance criteria or permission to release. No additional historically confirmed missing workflow or vendor account dependency was identified; use `PROJECT_STATE.md` to track the remaining implementation and environmental gates.

Matched staging M2 evidence: native one-use schema preview required approval despite the eligible-operation bypass. Browser decline was reflected in both gateway status and native receipt, with zero matching fixture tables. A separate authorized synthetic option write yielded a recoverable completion receipt and its test value was removed. A separate staging-only no-op also passed the normal one-time browser approval, exact single submission, native completed receipt recovery, and zero-row post-check. Fresh ordinary ChatGPT discovery and unattended hosted progression remain unverified.

The matched staging plugin-update dry run also returned an explicit no-mutation preview for two synthetic missing targets. Attempts to self-manage the running plugin were refused as protected state. No real update was selected or dispatched.

Live staged saved-skill lifecycle now passed for a synthetic account-scoped entry and resource, with exact readback and verified cleanup. Staging fleet preflight refused a nonexistent synthetic update without creating a runnable job. Fresh ordinary ChatGPT and actual unattended execution remain open.

Live matched staging browser-upload workflow passed: signed-in WordPress accepted one synthetic PNG, the gateway recovered its attachment details, and WordPress confirmed deletion of only that fixture. This does not verify attachment display in a fresh ordinary ChatGPT conversation.


Hosted scheduler capacity check: A new offline count through the existing `scheduled()` entry point used synthetic core offers and normal exact approvals. One site used 26–37 D1 calls and 2–4 mocked WordPress requests per tick; eight sites used 159–247 D1 calls and 16–32 mocked WordPress requests. Batches counted as one D1 call. All synthetic operations dispatched exactly once and completed by receipt plus version check. The eight-site tick exceeds the documented [Workers Free limit of 50 D1 queries per invocation](https://developers.cloudflare.com/d1/platform/limits/); one-site counts are under that limit, but actual hosted CPU, authentication and restore remain unverified. Free hosting is not a drop-in fleet replacement. No hosted API or WordPress instance was contacted.


Background post-trash cleanup, scoped dependent revision review: Isolated WordPress 7.2 verification now binds the exact ordinary core revisions of a single synthetic trashed page to the existing parent approval. After applying the private patch to a fresh copy, 14 focused checks, 70 private runtime regressions and 22 runner lifecycle checks passed. Changed revision rows refuse dispatch; a retained bound revision is uncertain even if WordPress reports parent deletion, without retry. Ordinary sibling history remained intact. Unreviewed metadata, nested children, autosaves, unfamiliar hooks and scheduled publication dependencies were refused. The change is local, not autoloaded or deployable as accepted functionality; normal-writer exclusion, private transport, scheduler and broader post/user footprints remain open.


Fleet observation and native background update verification: With normal approvals enabled, the exact installed `9e59f63` package rejected the gateway's stock plugin-update preview before it could discover an offered update; a real disposable WordPress 7.2 instance with a synthetic 1.0.0 → 2.0.0 ZIP reproduced the mismatch. The matched gateway also calls native core version/check-update and plugin/theme status to recover results. Draft fix `c38ef84` admits only those exact authenticated observations, with native capability and protected-state checks, no detach or write confirmation, and no general approval-bypass change. Actual plugin update still needed existing exact approval. In the isolated recheck, it queued before any file change, installed one local ZIP in a fresh WordPress worker process, retained activation, and returned the exact completed receipt and installed version in a separate request. Explicit non-mutation preview, scoped self-protection and continued exact approval of mutations passed. Exact extracted package plus patch: 226 integrated WordPress 7.2 checks passed. Remote regression assertions added in `9224d04`; remote CI/runtime artifact is pending. No staging redeploy, Gateway publication, production action, or proof of unattended hosted scheduling.


Full isolated fleet integration: the actual unchanged gateway MCP tools and scheduled handler exercised the repaired WordPress 7.2 package in a disposable, offline fixture. The gateway discovered the exact real synthetic stock offer, requested the ordinary browser approval using its native handler, dispatched once after approval, read the durable receipt, verified the installed version and did not dispatch again on a later tick. Every WordPress call initially went through the native MCP handler in a separate PHP process; a local-only package replaced the synthetic plugin. Operator/browser identity, provider-hosted scheduler delivery, multiple live sites and staging replacement remain unverified for the follow-up build. No external network, mail delivery or live site change.


Fleet-read repair staging acceptance: Owner approved the WordPress-only staging replacement. Rehashed the exact candidate `9224d04` ZIP (`47bba71e…08983`) and immediately prior rollback package (`9c8afcb6…a84c`). Reviewed the existing exact-site Installatron backup evidence and prior six-process installer/rollback rehearsal. The signed-in installer on `booking.fractalillumination.com` showed the same Unlimited WP MCP Next plugin in both columns and the single exact destination; WordPress confirmed “Plugin updated successfully.” The unchanged v6 gateway then returned WordPress 7.2 from `core version` and a bounded installed-source excerpt containing the new observation helper, which does not exist in the prior package. Did not change the site's existing approval setting, republish the gateway, run any third-party plugin update, send mail, or touch production. Live hosted scheduler and fresh ordinary ChatGPT tests are still open.


Live fleet inventory and permanent regression coverage: After the authorized WordPress-only replacement, the unchanged staging gateway returned a successful `show_fleet_dashboard` inventory for exactly `booking.fractalillumination.com`: no current plugin, theme or core offers, no active fleet jobs, no truncated results. No plan was confirmed and no live update was run. A separate test-only commit `a570d52` adds a positive stock plugin offer with an unchanged fixture before exact approval to the permanent integration suite; the installed package plus those assertions passed 228/228 in isolated WordPress 7.2. No package or gateway runtime changed by the regression commit. Hosted schedule delivery and fresh ordinary ChatGPT verification remain open.

Unattended fleet follow-up (Dec 13): An offline capacity fixture at the byte-matched v6 source showed that even a two-site core-update job peaks at 67 D1 calls per scheduled invocation (49 for exact approval requests, 45 to recover receipts). At a simulated [Workers Free D1 limit](https://developers.cloudflare.com/d1/platform/limits/) of 50 calls, the first synthetic site dispatched once and completed by receipt; the second stopped uncertain, without dispatch or replay. This confirms safe interruption behavior in the fixture, not successful Free hosting or actual provider scheduling. The separate positive-offer WordPress regression at `a570d52` passed all eight GitHub jobs; no runtime bits changed.

Dec 13, 21:59 UTC, WPVibe 1.20.5 baseline fleet planning capacity: A second isolated test measured the unchanged gateway's plan and confirmation separately from scheduled dispatch. For one, two, four, eight and 20 synthetic sites, a core-update plan used 14/27/53/105/261 D1 calls and 2/4/8/16/40 mocked WordPress reads; confirmation used 6/8/12/20/44 D1 calls and zero WordPress calls. No approvals or update jobs were sent to WordPress. Four-site planning itself exceeds the [50 D1 calls per Free invocation](https://developers.cloudflare.com/d1/platform/limits/), so reducing the work per scheduler tick alone cannot make the unchanged gateway a Free multi-site replacement. Avoid a Free-specific rewrite or fleet size restriction without an explicit design decision. Prioritize authenticated ordinary ChatGPT verification and an isolated runtime/restore proof on an adequately provisioned scheduler before choosing a host. Staging and production were unchanged.

Dec 13, 17:23–17:26 ET, WPVibe 1.20.5 single-site background database operations: the pinned `class-wpvibe-rest.php` keeps detach Worker-controlled, and `class-wpvibe-detached-ops.php` selects non-preview search-replace and mutating DB queries. The existing native `9224d04` package passed fresh-process exact approval, actual WordPress 7.2 `wp-cron.php` against a disposable SQLite fixture, one changed synthetic draft, intact unrelated draft, and durable approved/queued/started/completed receipt. Its public gateway did not select this native lane. Draft source `3a677b7` and tests at `831fe27` select it internally for explicitly confirmed non-preview search-and-replace and direct mutating `db query` shapes, without exposing a new flag or changing native validation, approvals, grant, receipt, database schema or live gateway. Both forms then passed end-to-end through the public gateway, exact browser approval handler, one queue, real isolated WordPress cron, exact readback, and a polling receipt. Plain SELECT, dry-run and unrelated commands remain on their existing path; other shapes, including CTE-based SQL, keep existing handling and are not claimed detached here. All 147 isolated gateway tests passed, including permanent no-replay coverage for a lost queue response. Initial isolated WordPress setup mail was intercepted; no mail or external request was delivered. Exact remote CI and later authorized staging gateway acceptance are pending. This is distinct from unattended hosted fleet scheduling and bulk deletion. No staging or production change. Owner explicitly skipped the 6 p.m. hourly check; fallback resumes at 7 p.m. EST.

The subsequent CTE correction covers confirmed terminal UPDATE and DELETE in single-site public run_wp_cli. Pinned 1.20.5's CLI and detached-operation selector provide the historical evidence. The native exact SQL preview, fresh WordPress approval, real cron processing, independent draft readback, and completed receipt were verified with the SQLite AST driver. The previous gateway-only candidate cannot provide this native preview. Earlier pending approvals are held for reconciliation. See the active PROJECT_STATE.md checkpoint for acceptance limits.

Private dependency-drift evidence (01a276e8): a post-meta change after exact approval, with the target post row unchanged, produced state_changed before dispatch and no replay on redelivery. This covers the isolated spy fixture only. The shipped suite lacks its typed footprint producer and post-claim comparison; hosted writer isolation remains open.

## Dec 15 — WordPress-native detached CTE UPDATE, MySQL

[Exact synthetic CI run](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/actions/runs/49591916785) passed on stock WordPress 7.2 and MySQL 8.4.13, test-only commit `d6a98c5`. Verified native MCP exact one-use approval, fresh cron, one changed draft, preserved control, one scoped completion, consumed job, and unchanged readback on the second cron. Network-disabled disposable fixture; no hosted or ordinary ChatGPT acceptance and no runtime change. The same fixture subsequently passed both UPDATE and DELETE at test-only commit `eb1b863497b6b1d0522b579a191f35b850009e09`, [push run 49593973368](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/actions/runs/49593973368), job `152718781799`. DELETE used a separate PHP process, synthetic target/control, connection and exact approval; the reviewed target was gone, control unchanged, durable job consumed, and one scoped completion unchanged on repeat cron. This establishes the two native MySQL cases only; hosted scheduling, ordinary ChatGPT and background bulk cleanup are not implied.
