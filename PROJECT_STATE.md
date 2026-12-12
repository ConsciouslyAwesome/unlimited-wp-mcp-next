# Unlimited WP MCP Next — Project State

Snapshot: 2026-12-11 (ET). State is evidence, not authorization. Follow ACTION_PLAN.md and global AGENTS.md.

## Goal and current task

Owner's clarified goal: independent no-WPVibe-subscription replacement preserving WPVibe's functionality, not a project to gain additional administrative power. Baseline WPVibe 1.20.5, pinned upstream `62bc77ccd1c15faf766f527a7935fe32f1b227d3`. Current task: complete core WPVibe parity and independence, core acceptance, and release packaging. Existing adapter code is preserved; separate integration and appointment-specific tests are deferred and are not release gates. Production frozen.

## Repository and exact candidate evidence

- Repository: https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next
- Default branch: `codex/unlimited-next`; active integration: `codex/pr4-amelia-integration`, [draft PR #5](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/pull/5). PRs #3 and #4 remain separate/unmerged per PR #5 history.
- PR #5 dated record: merge conflict reconciled at `c8713b3560ec428de24a622b111aed4b7f0f2145`; CI passed. Later exact Amelia 9.11 runtime/test candidate `66ddc8229f937780de05759c4eaa899e716f1de9` recorded as draft and mergeable. Verify actual branch head before execution; this snapshot does not claim current head equals runtime commit.
- Recorded CI for 66ddc82: [PHP lint/integration](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/actions/runs/48634306134), [Amelia](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/actions/runs/48634306123), [Updater](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/actions/runs/48634306120), passing PHP 8.1/8.3 and WP 6.9/7.2 fixtures; native 9.10/9.11 profiles, fail-closed unknown versions, gateway and extracted ZIP checks. These were reported in PR #5; CI logs were not independently rerun for this snapshot.
- Verified archives per PR record:
  - `unlimited-wp-mcp-next-2.0.1-66ddc82-amelia911.zip`, SHA-256 `ba4003845dc947ffa8115feed923f28853e779102a5a272e4367143df9c840cd`.
  - `isolated-staging-gateway-v3-66ddc82-amelia911.zip`, SHA-256 `8bedee8ad2e42b68751465e7dd7f330f42a9ae14ebb1df7b3e8a994fd052f899`; [saved gateway archive](https://chatgpt.com/library?file_id=libfile_ad9d9d8bd2f081918ac7af5bd1e7cdfc&account_id=personal). Archive bytes not rehashed this session.
- Historical rollback packages preserved per PR; verify availability before staging replacement.

## Historical live state (read-only observation 2026-12-11)

Using the private staging connector, list_sites returned only Divi Staging, `booking.fractalillumination.com`, alias `divi-staging`, connected. site_info succeeded: WordPress 7.2, PHP 8.3.37, Next 2.0.1, administrator context. Plugin listing includes Amelia, Next, legacy Unlimited, staging isolation helper and Healing Room Bridge. Listing does not prove isolation behavior, exact runtime commit, matching gateway revision, or safe side effects. No live writes performed.

A prior Work report supplied by the owner states 66ddc82 was installed and native 9.11 retrieval, change preview, dry-run and stale-state rejection passed. The earlier repository record says live installation was not yet verified. Reconcile rather than discard this later report. Rescheduling and appointment-specific isolation remain deferred; the matching gateway was subsequently deployed (see chronology). Do not mutate appointments.

## Milestone status

| Milestone | Status | Evidence / remaining |
| --- | --- | --- |
| M1 Reconcile | PARTIAL | Candidate artifacts and rollback verified; changed installed PHP files match 66ddc82; full runtime fingerprint remains open. Gateway v4 deployed and connected. Confirm exact installed identity and current core catalog. |
| M2 Core staging acceptance | PARTIAL | SQL/CTE and gateway connectivity passed. Complete outstanding core approval, write/readback, dry-run, receipt and ordinary ChatGPT discovery/reconnect checks using safe synthetic fixtures. |
| M3 Parity/independence | PARTIAL | Reviewed existing migration, interface, resource, approval, connection and updater evidence; source invariants passed, live native Openverse and local workflow loaded. Public compatibility gateway live behavior and residual hosted-contract owner review remain. |
| M4 Release candidate | PARTIAL | Exact runtime/test and docs-head CI green; local staging pair archive checksums, CRC and all 111/19 file hashes passed. Final release candidate and acceptance still gated by M2/M3. |
| M5 Release decision | NOT STARTED | No merge/publish/production deployment authorized. |

## Existing evidence and carry-forward decisions

- Earlier corrected control-plane acceptance included read-only SELECT/CTE, protected state refusal, exact approval, alteration/replay rejection, readback/receipts, administrator bypass behavior and synthetic Amelia operations. Treat these as historical unless tied to current exact build. Do not redo unrelated successful tests blindly.
- Earlier source audit retained 26 documented baseline public tool names plus two adapters (28 public tools), 51 native descriptors (48 without optional Abilities API) and 131 CLI entries. These counts are not proof of every workflow's runtime acceptance and may differ on the integrated native catalog.
- Source audit records independent authentication, release discovery, image-provider adapters and local workflow guidance with no active vendor relay/account/quota dependency. Exact proprietary hosted schemas/worker behavior are not available in GPL source. Independent providers can impose their own costs/limits. No promise of commercial-builder certification.
- Prior production OAuth reconnect problem and historical image-provider transport failures remain separately recorded in FINAL-ACCEPTANCE-2.0.1.md and MIGRATION.md; verify relevance to the actual release, do not automatically redesign.
- Healing Room Bridge is explicitly out of scope. Do not modify it or unrelated plugins to finish MCP.

## Next authorized work

1. Confirm branch head and reuse verified CI/artifact and gateway v4 deployment evidence.
2. Prioritize M3: reconcile baseline parity reports, independent service dependencies, public gateway workflows and observed core deficiencies. Fix only demonstrated baseline blockers.
3. Complete remaining M1/M2 core build identity, ordinary ChatGPT discovery/reconnect, approval and SQL acceptance using safe synthetic non-appointment fixtures; verify rollback and test-specific isolation.
4. Complete M4 matched release artifacts, exact-head verification and handoff documentation.
5. Obtain owner decision before M5 merge/release/deployment.

## Deferred separate integration work

Existing Amelia adapter code remains unchanged. No further Amelia version investigation, rescheduling, appointment tests, isolation helper installation or infrastructure work is authorized as part of the core fork. Historical records below remain evidence only; their earlier continuation instructions and blockers are superseded by the scope clarification. Do not reopen these tasks unless separately requested or a demonstrated regression blocks baseline WPVibe functionality.

## Source records

- [PR #5 acceptance chronology](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/pull/5)
- [Pinned upstream attribution](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/blob/codex/pr4-amelia-integration/UPSTREAM.md)
- [Migration scope](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/blob/codex/pr4-amelia-integration/MIGRATION.md)
- [Control-plane parity](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/blob/codex/pr4-amelia-integration/CONTROL-PLANE-PARITY.md)
- [Prior acceptance audit](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/blob/codex/pr4-amelia-integration/FINAL-ACCEPTANCE-2.0.1.md)
- Owner's prior Work report and direct staging list_sites/site_info observations this session.

Update after each milestone with exact evidence, blockers, deferred work and next action. Do not edit the approved design goal through state updates.


## Historical reconciliation — December 11, 2026 (ET)

**VERIFIED:** Read global AGENTS.md and the approved branch ACTION_PLAN.md and PROJECT_STATE.md. Correct integration branch is on GitHub, not the unrelated dirty local `restored-active` checkout or divergent `merged-next` branch; preserve those working trees and accepted historical artifacts. PR #5 initially head `e32ddc4defecd42b08d6e6a764202ddc1f499151`, draft/open/mergeable; comparison to 66ddc82 shows only ACTION_PLAN.md and PROJECT_STATE.md added. Three successful GitHub Actions runs for each: runtime 48634306134/48634306123/48634306120; docs head 48850009326/48850009338/48850009350. No runtime or test code change in this session. The current branch also contains a documentation-only staging checkpoint in CONTROL-PLANE-PARITY.md (commit `bd607ce146007ce3c23e7f13f30aeb548bc046c6`).

**Artifact checks:** Rehashed both exact 66ddc82 archives against hashes above. Python ZipFile CRC clean; every archive member hash matched corresponding manifest (111 WP, 19 staging gateway files). Source commit manifest 66ddc82. All six paths and hashes in `restored-active/reconciled-pr5-20261210/artifacts/ROLLBACK-SHA256SUMS.txt` verified. Files remain unmodified under `restored-active/amelia-911-20261210/artifacts/`. Local `tests/acceptance-audit.py`: four invariant groups passed (version consistency, no known active vendor hosts/keys or test/example seeds, independent updater source and 28 public names with zero exact hosted-contract claims, independent resource endpoints/workflows). `node --test gateway-staging/tests/native-integration.test.mjs`: 1/1 (staging-only, exact pending recovery, no replay on ambiguity).

**Live M1/M2 evidence:** Existing private staging connector lists only `divi-staging` at booking.fractalillumination.com. WP 7.2/PHP 8.3.37, Unlimited Next 2.0.1 and Amelia 9.11 active. Full unredacted file reads match exact GitHub 66ddc82 text for class-uwnext-amelia.php (24,130 bytes) and local-tools.php (28,188 bytes), the only WordPress runtime changes from c8713b3. Whole 111-file live inventory not independently fingerprinted; do not equate this proof with entire installed ZIP identity. The Site metadata shows version 3, source `8502f88586e820305ee64a07aae84e51d5c2690f`, deployment `appgdep_6b159c5b7f0881919ad72c09af68da43`; earlier versions retained. Stale client tool descriptions say Amelia 9.10, unlike candidate; CLI read-only SQL description correct. Gateway not demonstrated byte-identical to the newer candidate. Read-only SELECT (1 row), recursive CTE (3 rows), synthetic appointment 98 get/note preview/stale-state 409/explicit dry-run passed. Both baseline and independent post-preview reads show identical fingerprint `79bb6c0ffa70de5258fbd3a32ed380c945105d72aefa31d79382a0804b303e0a`, unchanged booking 152/customer 106/service 12/employee 1/location 4. No appointment mutation or notification sent by these calls.

**BLOCKED isolation:** CLI plugin list explicitly reports isolation helper 0.1.0 inactive; incompatible with 9.11 and its unrelated-plugin pause is unacceptable for this scope. The prior compatible 0.2.0 archive was located in Library (https://chatgpt.com/library?file_id=libfile_7415f35e8d148191bea3cf6d6f8b31f9&account_id=personal; 5,391 bytes), but the supported downloader failed with `hosted apps tools/list request failed: network`. No local 0.2.0 bytes recovered; do not retry the warned transfer in this workspace. No isolate action, mutation, bypass, native time-slot probe that might call external calendars, or restoration attempted. Need review of actual 0.2.0 source/behavior, successful staging-only installation, active guards and verified isolation counts before any synthetic appointment write.

**BLOCKED gateway:** Site host resolved but outbound TCP 443 failed WinError 10013 (workspace permissions). Do not redesign or create a second gateway/registration. Existing matching staging ZIP is already in Library (https://chatgpt.com/library?file_id=libfile_ad9d9d8bd2f081918ac7af5bd1e7cdfc&account_id=personal) and local copy confirmed. Deploy only to the existing isolated Site in an environment with authorized source access; preserve DB, registry, key, grants, audience and rollback v3. Refresh ordinary ChatGPT discovery and verify actual catalog. No production Site, release, PR merge or deployment.

**M3 reconciliation:** Existing MCP-PARITY.json/.md, MIGRATION.md, APPROVAL-PARITY.md, CONTROL-PLANE-PARITY.md, CONNECTION-PARITY.md, IMAGE-SKILL-PARITY.md, FINAL-ACCEPTANCE-2.0.1.md, RELEASING.md and UPSTREAM.md remain evidence sources, not new requirements. Current staging native `load_skill(content)` returned local guidance; native `search_images` Openverse returned licensed/attributed mountain landscape result in one request (HTTP 200, 755ms). Historical Openverse transport failure did not recur for this probe. Native staging catalog does not certify the 28-name public compatibility gateway, actual OAuth reconnection, public Unsplash/skill lookup wrappers or live updater. Source-backed public/CLI/content/builder workflow preservation and local provider, routing, approval, updater/deferred job replacements carry forward from existing audited CI; no independent commercial builder certification or exact closed-hosted parity. Independent provider cost/rate limits, inaccessible historical contracts and production reconnect remain explicit limitations for owner review. No new observed blocker warrants source changes.

**Resume in a connected environment:** Recover and inspect exact 0.2.0 helper from Library; use the existing staged WordPress installation and verify protections (including absence of real external writes, preserving unrelated HRB). Use verified matching gateway archive through the existing Site source workflow, retaining rollback and access settings. Complete fresh discovery, isolation, and outstanding M2 live read/write acceptance with synthetic state restore; reuse exact-build test evidence. Then finish residual M3 review and M4 final bundle with matched public/isolated gateway distinctions; ask the owner for M5 release decision. No production/merge/publish authorization. The two environment gates, not a source defect, block live continuation in this workspace.

## Historical connected environment continuation — December 11, 2026 (ET)

- Read saved global AGENTS.md, approved ACTION_PLAN.md, PROJECT_STATE.md and control-plane report. PR #5 pre-check head `423badce73f0fe6807fba569c64ae9bfb067c701`, draft, mergeable; comparison with runtime 66ddc82 shows only the three documentation files, no runtime drift.
- Recovered both previously blocked Library ZIPs. CRC checks passed. Gateway SHA-256 matches the recorded `8bedee8ad2e42b68751465e7dd7f330f42a9ae14ebb1df7b3e8a994fd052f899`; helper SHA-256 `5e81ababda1a781fd6f05d9e386d41e091434f9d85d8ce14575305657b6b23a7`. Reviewed helper source and README in full. The helper is explicitly defense in depth, not an egress firewall, and requires independently verified deny-by-default PHP worker egress, scoped calendar read credentials, external transport negative probes and a hosting administrator assertion before booking writes. Do not set that assertion as a substitute for evidence. The installed helper remains 0.1.0 inactive, and 0.2.0 is not yet installed. No appointment mutation performed. Hosting controls and snapshot readiness are not verified.
- **Gateway deployment blocker resolved.** Existing staging Site source opened at `8502f88586e820305ee64a07aae84e51d5c2690f`. Compared all tracked files with the verified archive, ignoring CRLF normalization: only src/amelia.js, src/store.js and tests/native-integration.test.mjs differed. Applied those three verified files; local Node integration suite passed; rebuilt dist and compared with candidate (normalized line endings identical). Existing Site source commit `26d5e6b85b1f8278f6f951f65311d57e648b2886`, version 4 deployed successfully (deployment `appgdep_6b1ca5c496008191b545b58ceded6313`). Version 3 remains available for rollback. Site access policy and OAuth client identity independently confirmed unchanged. No new Site, DB migration or production deployment.
- Post-deploy live connector list_sites returned only existing connected divi-staging; get appointment 98 returned unchanged fingerprint `79bb6c0ffa70de5258fbd3a32ed380c945105d72aefa31d79382a0804b303e0a`, employee 1/service 12/location 4/booking 152/customer 106. Connection still works; current conversation's cached tool schema still describes 9.10, so fresh discovery of 9.11 wording is not yet certified. Read-only installed plugin listing shows 92 visible text files; entire ZIP identity still unverified.
- Remaining M1/M2 gate is actual staging infrastructure isolation and compatible helper installation/activation, followed by fresh client discovery and synthetic write/restore acceptance. M3/M4 carry forward prior evidence; M5 remains unauthorized. No WP MCP runtime source changes, no production action, no release or merge.

## Owner scope correction — December 11, 2026 (ET)

The core project is solely the independent subscription-free WPVibe 1.20.5 replacement. Appointment-specific acceptance and isolation are deferred, not M1–M5 blockers. Preserve existing code and historical evidence. Continue core parity, independent functionality, control-plane acceptance and release candidate verification. No production action, merge or release authorized.
