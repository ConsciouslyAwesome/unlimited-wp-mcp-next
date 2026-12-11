# Unlimited WP MCP Next — Project State

Snapshot: 2026-12-11 (ET). State is evidence, not authorization. Follow ACTION_PLAN.md and global AGENTS.md.

## Goal and current task

Owner's clarified goal: independent no-WPVibe-subscription replacement preserving WPVibe's functionality, not a project to gain additional administrative power. Baseline WPVibe 1.20.5, pinned upstream `62bc77ccd1c15faf766f527a7935fe32f1b227d3`. Preserve existing approved Amelia work. Current task: M1 reconciliation, then outstanding M2 staging acceptance. Production frozen.

## Repository and exact candidate evidence

- Repository: https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next
- Default branch: `codex/unlimited-next`; active integration: `codex/pr4-amelia-integration`, [draft PR #5](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/pull/5). PRs #3 and #4 remain separate/unmerged per PR #5 history.
- PR #5 dated record: merge conflict reconciled at `c8713b3560ec428de24a622b111aed4b7f0f2145`; CI passed. Later exact Amelia 9.11 runtime/test candidate `66ddc8229f937780de05759c4eaa899e716f1de9` recorded as draft and mergeable. Verify actual branch head before execution; this snapshot does not claim current head equals runtime commit.
- Recorded CI for 66ddc82: [PHP lint/integration](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/actions/runs/48634306134), [Amelia](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/actions/runs/48634306123), [Updater](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/actions/runs/48634306120), passing PHP 8.1/8.3 and WP 6.9/7.2 fixtures; native 9.10/9.11 profiles, fail-closed unknown versions, gateway and extracted ZIP checks. These were reported in PR #5; CI logs were not independently rerun for this snapshot.
- Verified archives per PR record:
  - `unlimited-wp-mcp-next-2.0.1-66ddc82-amelia911.zip`, SHA-256 `ba4003845dc947ffa8115feed923f28853e779102a5a272e4367143df9c840cd`.
  - `isolated-staging-gateway-v3-66ddc82-amelia911.zip`, SHA-256 `8bedee8ad2e42b68751465e7dd7f330f42a9ae14ebb1df7b3e8a994fd052f899`; [saved gateway archive](https://chatgpt.com/library?file_id=libfile_ad9d9d8bd2f081918ac7af5bd1e7cdfc&account_id=personal). Archive bytes not rehashed this session.
- Historical rollback packages preserved per PR; verify availability before staging replacement.

## Live state (read-only observation 2026-12-11)

Using the private staging connector, list_sites returned only Divi Staging, `booking.fractalillumination.com`, alias `divi-staging`, connected. site_info succeeded: WordPress 7.2, PHP 8.3.37, Next 2.0.1, administrator context. Plugin listing includes Amelia, Next, legacy Unlimited, staging isolation helper and Healing Room Bridge. Listing does not prove isolation behavior, exact runtime commit, matching gateway revision, or safe side effects. No live writes performed.

A prior Work report supplied by the owner states 66ddc82 was installed and native 9.11 retrieval, change preview, dry-run and stale-state rejection passed. The earlier repository record says live installation was not yet verified. Reconcile rather than discard this later report. Rescheduling, verified full isolation and matching gateway deployment remain pending in that report. Do not mutate until isolation independently verified.

## Milestone status

| Milestone | Status | Evidence / remaining |
| --- | --- | --- |
| M1 Reconcile | IN PROGRESS | Read-only connectivity confirmed; exact installed build/gateway, isolation and rollback pending. |
| M2 Staging acceptance | PARTIAL | Historical integrated acceptance and automated suites passed; latest exact-build live validation incomplete. |
| M3 Parity/independence | PARTIAL | Existing migration and acceptance audits cover most source workflows; reconcile demonstrated gaps and limitations, not a new audit. |
| M4 Release candidate | PARTIAL | Verified historical source/packages, not a final accepted matched release. |
| M5 Release decision | NOT STARTED | No merge/publish/production deployment authorized. |

## Existing evidence and carry-forward decisions

- Earlier corrected control-plane acceptance included read-only SELECT/CTE, protected state refusal, exact approval, alteration/replay rejection, readback/receipts, administrator bypass behavior and synthetic Amelia operations. Treat these as historical unless tied to current exact build. Do not redo unrelated successful tests blindly.
- Earlier source audit retained 26 documented baseline public tool names plus two adapters (28 public tools), 51 native descriptors (48 without optional Abilities API) and 131 CLI entries. These counts are not proof of every workflow's runtime acceptance and may differ on the integrated native catalog.
- Source audit records independent authentication, release discovery, image-provider adapters and local workflow guidance with no active vendor relay/account/quota dependency. Exact proprietary hosted schemas/worker behavior are not available in GPL source. Independent providers can impose their own costs/limits. No promise of commercial-builder certification.
- Prior production OAuth reconnect problem and historical image-provider transport failures remain separately recorded in FINAL-ACCEPTANCE-2.0.1.md and MIGRATION.md; verify relevance to the actual release, do not automatically redesign.
- Healing Room Bridge is explicitly out of scope. Do not modify it or unrelated plugins to finish MCP.

## Next authorized work

1. Read approved plan; confirm branch head and CI/artifact identity.
2. Check exact installed staging/gateway revision, actual isolation and rollback readiness without mutation; reconcile reported installation and existing evidence.
3. If matching gateway is absent, use the verified staging-only archive and authorized deployment route; verify fresh connector catalog. Previous Work network could not reach the gateway Git host.
4. Complete only outstanding exact-candidate acceptance checks in M2. Use synthetic fixtures with restoration; stop if side effects cannot be isolated.
5. Close existing baseline matrix and prepare final release evidence in M3–M4. Obtain owner decision before M5 merge/release/deployment.

## Source records

- [PR #5 acceptance chronology](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/pull/5)
- [Pinned upstream attribution](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/blob/codex/pr4-amelia-integration/UPSTREAM.md)
- [Migration scope](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/blob/codex/pr4-amelia-integration/MIGRATION.md)
- [Control-plane parity](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/blob/codex/pr4-amelia-integration/CONTROL-PLANE-PARITY.md)
- [Prior acceptance audit](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/blob/codex/pr4-amelia-integration/FINAL-ACCEPTANCE-2.0.1.md)
- Owner's prior Work report and direct staging list_sites/site_info observations this session.

Update after each milestone with exact evidence, blockers, deferred work and next action. Do not edit the approved design goal through state updates.
