# Unlimited WP MCP Next — Project State

Snapshot: 2026-12-11 (ET). Follow ACTION_PLAN.md and global AGENTS.md.

## Controlling objective

Complete an independent, subscription-free replacement for WPVibe 1.20.5 preserving its documented functionality and practical workflows. No feature expansion, redesign, or unrelated integration work.

## Repository and verified state

- Active branch: `codex/wpvibe-fork-completion`. Baseline: upstream `62bc77ccd1c15faf766f527a7935fe32f1b227d3`.
- Existing integration history preserved at `5b995328eb1213e6e3c95a3098b8ac00111e6c63`. Runtime candidate `66ddc8229f937780de05759c4eaa899e716f1de9`; PHP 8.1/8.3 and WordPress 6.9/7.2 CI passed, including gateway and package checks. Historical artifacts and test evidence are retained in prior commits, not active requirements.
- Exact runtime WordPress ZIP SHA-256 `ba4003845dc947ffa8115feed923f28853e779102a5a272e4367143df9c840cd`; gateway ZIP SHA-256 `8bedee8ad2e42b68751465e7dd7f330f42a9ae14ebb1df7b3e8a994fd052f899`. CRC and 111/19 member manifest checks passed; six rollback artifacts previously verified.
- Staging gateway version 4 deployed successfully at source `26d5e6b85b1f8278f6f951f65311d57e648b2886` and deployment `appgdep_6b1ca5c496008191b545b58ceded6313`. Existing access policy and OAuth client preserved; version 3 rollback available. Staging connection confirmed; ordinary fresh discovery/reconnect remains open.
- Staging WordPress 7.2, PHP 8.3.37, Next 2.0.1. Changed runtime files verified against candidate; full installed fingerprint not yet verified.
- Live read-only SELECT/CTE, independent Openverse image search, local workflow guidance passed. Prior control-plane evidence covers protected state refusal, exact approval, alteration/replay rejection, receipts and administrator bypass; reuse exact-build evidence, verify outstanding core checks.

## Milestones

| Milestone | Status | Remaining |
|---|---|---|
| M1 Reconcile | Partial | Full installed identity and core catalog |
| M2 Core acceptance | Partial | Fresh discovery/reconnect, outstanding approval/SQL and synthetic write/readback checks |
| M3 Parity and independence | Partial | Public gateway behavior, baseline coverage and residual hosted-contract review |
| M4 Release candidate | Partial | Matched final artifacts, CI, setup and rollback instructions |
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
