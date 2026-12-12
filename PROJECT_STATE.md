# Unlimited WP MCP Next — Project State

Snapshot: 2026-12-11 (ET); verified against draft PR #6. Follow ACTION_PLAN.md and global AGENTS.md.

## Controlling objective

Complete an independent, subscription-free replacement for WPVibe 1.20.5 preserving its documented functionality and practical workflows. No feature expansion, redesign, or unrelated integration work.

## Repository and verified state

- Active branch: `codex/wpvibe-fork-completion`, [draft PR #6](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/pull/6). Reconciled parent head `ff25e85d1b29e94748720b085bed4d8c8fd2c8b4`; PR #5 head `5b995328eb1213e6e3c95a3098b8ac00111e6c63` retained as history. Baseline: upstream `62bc77ccd1c15faf766f527a7935fe32f1b227d3`.
- Existing integration history preserved at `5b995328eb1213e6e3c95a3098b8ac00111e6c63`. Runtime candidate `66ddc8229f937780de05759c4eaa899e716f1de9`; PHP 8.1/8.3 and WordPress 6.9/7.2 CI passed, including gateway and package checks. Historical artifacts and test evidence are retained in prior commits, not active requirements.
- Exact runtime WordPress ZIP SHA-256 `ba4003845dc947ffa8115feed923f28853e779102a5a272e4367143df9c840cd`; gateway ZIP SHA-256 `8bedee8ad2e42b68751465e7dd7f330f42a9ae14ebb1df7b3e8a994fd052f899`. CRC and 111/19 member manifest checks passed; six rollback artifacts previously verified.
- Staging gateway version 4 deployed successfully at source `26d5e6b85b1f8278f6f951f65311d57e648b2886` and deployment `appgdep_6b1ca5c496008191b545b58ceded6313`. Existing access policy and OAuth client preserved; version 3 rollback available. Staging connection confirmed; ordinary fresh discovery/reconnect remains open.
- Staging WordPress 7.2, PHP 8.3.37, Next 2.0.1. Changed runtime files verified against candidate; full installed fingerprint not yet verified.
- Live read-only SELECT/CTE, independent Openverse image search, local workflow guidance passed. Prior control-plane evidence covers protected state refusal, exact approval, alteration/replay rejection, receipts and administrator bypass; reuse exact-build evidence, verify outstanding core checks.

## Milestones

| Milestone | Status | Remaining |
|---|---|---|
| M1 Reconcile | Partial | Full installed byte fingerprint and matching public gateway |
| M2 Core acceptance | Partial | Fresh public discovery/reconnect and safe synthetic approval/write/readback/uncertainty checks |
| M3 Parity and independence | Partial | Public gateway live behavior and owner review of residual hosted contracts |
| M4 Release candidate | Partial | Deployable gateway packaging and live acceptance of matched components |
| M5 Release decision | Not started | Owner decision; no merge, publish or production deployment authorized |

## Next authorized work

1. Confirm current branch head and use verified artifacts and existing CI.
2. Prioritize baseline parity and independence; reconcile MCP-PARITY.json/.md, MIGRATION.md, APPROVAL-PARITY.md, CONTROL-PLANE-PARITY.md, CONNECTION-PARITY.md, IMAGE-SKILL-PARITY.md, FINAL-ACCEPTANCE-2.0.1.md, RELEASING.md and UPSTREAM.md. Historical references are evidence, not authorization for unrelated work.
3. Finish core approval, SQL, WordPress integration and ordinary ChatGPT connectivity acceptance using safe disposable fixtures and test-specific isolation. Fix only demonstrated baseline blockers.
4. Build and verify matched release packages and handoff documentation.
5. Request a release decision before any merge, publication or production rollout.

## Evidence and limitations

Prior source audit classified 26 documented public tool names plus two adapters, 51 native descriptors and 131 CLI entries. No active vendor relay/account/quota dependency identified. Exact proprietary hosted contracts are unavailable; independent provider costs and limits may apply. No claim of exact closed-service parity or commercial-builder certification. Prior production reconnect issue remains to be assessed for relevance. Keep production frozen.

Update this document after milestones. Exclude all unrelated integration development and testing from completion criteria.

## December 11 (ET) — PR #6 core reconciliation

- GitHub reports PR #6 open, draft and mergeable. All eight checks passed on parent `ff25e85`: PHP 8.1/8.3, guards and updater on both, WordPress 6.9/7.2 SQLite integration. [PHP/package/gateway](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/actions/runs/48915118208), [integration and guards](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/actions/runs/48915118251), [updater](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/actions/runs/48915118237). Runtime candidate to parent comparison contains only three documentation paths; no runtime drift. The earlier runtime CI also passed all eight checks.
- Rehashed both prior archives: exact SHA-256 matches above; CRC clean, 111 WordPress/19 isolated gateway members. Every WordPress runtime allowlisted member matches the parent's Git blob after CRLF-to-LF normalization (19 already byte-identical, 111 normalized; zero missing or different). All six historical rollback ZIP hashes independently rechecked and matched. Existing checkout has unrelated local changes; preserved untouched. Work Git network cannot reach GitHub; repository reads through GitHub connector succeeded.
- Hosting readback: staging Site project `appgprj_6adbb7263cac81918c01cb1b546d91c7` v4, source `26d5e6b85b1f8278f6f951f65311d57e648b2886`, deployment `appgdep_6b1ca5c496008191b545b58ceded6313` succeeded, custom access unchanged, MCP ready; v3 saved rollback confirmed. Its archive digest is `f33f76065e626f666d4bee6b09e55a4b3f9aebbaa5e7a16361c65f64bd620207`. This is the native isolated gateway, not proof that the repository public compatibility gateway is deployed. Prior source ZIP is separately verified; the actual deployed version's source bytes were not retrieved.
- Live isolated registry contains only the intended staging site (connected); fresh site_info returned expected URL, WP 7.2/PHP 8.3.37/Next 2.0.1. File listing returned 92 of 111 archive members, all with exactly corresponding sizes, no unexpected listed paths; API filters 19 extensions/notice/workflow paths. Prior exact changed-file evidence retained; the listing is not a full installed content fingerprint. No site changes.
- Core live SQL: constant SELECT 47, WITH SELECT, EXPLAIN SELECT 1 and SHOW VARIABLES LIKE version all succeeded on the guarded read path without browser approval. CLI workflow load succeeded but wrongly said *every* SQL read requires approval. Corrected only independently authored CLI guidance and its generated gateway copy, with a regression test that failed against old guidance and passes with corrected text. Approval scope, runtime handlers, credentials and accepted protections unchanged. Guidance correction is local/source only until separately deployed.
- Materialized the parent's gateway and workflows from authenticated GitHub file reads into a separate workspace; 129 existing tests passed, then 130 passed after the guidance correction. The pinned parity matrix covers all 26 documented names, no missing names; exact local discovery tests verify 28 core compatibility tools plus four retained historical extensions, 51 native descriptors, explicit URL targeting and hidden native aliases. 131 CLI entries and updater, provider, routing, editor/builder, approval and deferred-job evidence remain in existing reports and exact runtime CI. No new vendor dependency or entitlement; closed-service limits and independent provider costs remain as documented.
- Current connected staging connector instead advertises native explicit-site/approval-ID tools. Consequently the live public catalog/URL envelope, compatibility approval handoff, gateway-side resources, fresh ordinary ChatGPT discovery/reconnect and synthetic write/restore/uncertainty remain unverified. Do not substitute native-only success for these tests. No new write probes until a disposable fixture and test-specific isolation are verified. No production access, release, merge, publication or gateway change.

The exact corrected-source CI and candidate package evidence follow; owner release decision remains separate.

### Candidate verification and remaining deployment gate

- Exact updated runtime commit `c03fb6215957a6bebf3bf39e396727ce02b022f9`: all eight GitHub checks passed ([PHP/gateway and extracted package](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/actions/runs/48915952050), [WP 6.9/7.2 and guards](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/actions/runs/48915952058), [updaters](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/actions/runs/48915952094)). The CI staging artifact [16589664325](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/actions/runs/48915952050/artifacts/16589664325) is present and unexpired, tied to that exact commit; outer Actions artifact digest `eb2579f87b45114f3684ede7e4a5ca92066d80f2e92818c33ec7a8644ad77a0c`.
- Built matching source-derived local artifacts in project workspace `wpvibe-fork-completion/artifacts/c03fb62/`. WordPress `unlimited-wp-mcp-next-c03fb62.zip` (111 members, SHA-256 `c3a728dee75d66f7ef830cb98dcb0aea008090f8f2889218e08f699c18b9e481`); gateway `unlimited-wp-mcp-next-gateway-source-c03fb62.zip` (18 members incl. license/provenance, SHA-256 `64af628330d5dcee399a3945774a6554531aa1f311b91f2d606d7e6cdab0fabd`). Both ZIP CRC checks and every member's exact Git blob/byte comparison passed, no fixtures, credentials or deployment identity included. Manifest, checksums and source commit retained alongside. Gateway bundle is the portable source component, not a deployed Site archive; the existing isolated hosting wrapper remains necessary. This is a verified candidate, not a final production release.
- Existing synthetic draft 248205 was confirmed in staging. Scoped search-replace `--dry-run` on its unique title and post_title column reported one prospective replacement, `result_type=preview`, `mutation_performed=false`, `preview=true`. Independent SQL readback matched the before state exactly. No mutation or approval-setting change. This closes explicit core dry-run/readback on the prior deployed runtime; fresh public transport acceptance is still required.
- Read-only live staging D1 schema shows `DB` binding, seven current tables, and neither `compat_pending` nor `connection_observations`. Existing migration files 0001 and 0002 are additive and required for public gateway approval recovery/connection evidence. Current staging is not ready for a blind public-gateway package swap. Preserve existing binding, registry, grant, encryption key, access policy and staging-only targeting. Do not apply the conditional legacy seed cleanup unless actual matching rows and authorization are verified. No database rows or schema changed.
- Fresh TCP attempt to existing Site source Git host `git.chatgpt-team.site:443` was denied by workspace access permissions. This is the specific deployment blocker. The Sites metadata API confirms v4 and rollback v3 but does not supply source bytes or a database migration/write path from this Work environment. Do not force a redeployment or replace the site. The next authorized environment-capable session must build the existing hosting wrapper against this exact source, retain staging-only routing, review/backup and apply needed additive migrations, then perform public catalog, OAuth/reconnect, approval/receipt/readback and uncertainty tests with isolated synthetic fixtures. Complete M1–M4 acceptance before M5; no separate integration work.
