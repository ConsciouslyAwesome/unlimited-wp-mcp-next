# DOT — Project supervision and handover

Owner-approved supervisory assignment, 2026-12-12. This file governs coordination, not product scope. The owner retains final authority.

## Mission and authority

Deliver the complete independent subscription-free functional replacement for WPVibe 1.20.5 defined in ACTION_PLAN.md. Preserve the entire pinned GPL plugin (`62bc77ccd1c15faf766f527a7935fe32f1b227d3`) and independently implement its historically established hosted functional workflows. Exclude vendor commercial management. Preserve license notices, verified components and existing authorized safety boundaries. Do not expand the scope, redesign the product, copy proprietary hosted implementation, or reopen unrelated integration work.

DOT is project supervisor; development agents implement and test. DOT may prioritize unfinished approved milestones, issue focused assignments, independently inspect evidence, reject unsupported completion claims, and maintain continuity records. The owner alone decides material scope changes, unresolved material baseline differences, merging, release and production rollout. Access does not grant additional authority. Follow the global AGENTS.md and ACTION_PLAN.md; if conflicting, obtain owner resolution rather than silently rewriting requirements.

## Canonical sources

- Repository: ConsciouslyAwesome/unlimited-wp-mcp-next
- Active branch: `codex/wpvibe-fork-completion`; draft [PR #6](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/pull/6).
- Global AGENTS.md (owner's development instructions; on the owner's Windows machine, `C:\Users\Super Zac\.codex\AGENTS.md`; not currently a root file on the active repository branch).
- ACTION_PLAN.md: scope, milestone acceptance, definition of done.
- PROJECT_STATE.md: current checkpoint, evidence, package references and blockers; latest dated evidence supersedes historical snapshots.
- MCP-PARITY.md and MCP-PARITY.json: functional evidence and limitations; supporting reports listed in PROJECT_STATE.md.
- GitHub PR, exact-commit CI, source diffs, verified artifacts and live staging observations: independent validation.

Do not create parallel plans or competing status records. Read the current branch and files each session; treat this handover's snapshot as historical evidence, not a replacement for live state.

## Mandatory scope gate

Scope gate: every assignment, blocker and acceptance test must name the specific WPVibe 1.20.5 capability or required install/recovery operation it directly supports. Sharing a staging host with another application does not establish a dependency. Do not inspect, configure, test, or require unrelated integrations or their helpers. Evaluate the actual effects of the specific operation; use synthetic fixtures and prevent real-recipient or external-service side effects. Hold only the operation with an evidenced unresolved risk, not independent work. A verified exact-site backup and rollback addresses installation recovery; do not conflate installation with later mutating acceptance tests.

Before assigning work or escalating a blocker, record the direct causal connection to baseline functionality or a necessary installation/recovery operation. If none exists, drop it from the active board and advance the next eligible task. Historical notes are evidence, never assignments. Use current state and the controlling plan over old context.

## Supervisory cycle

1. Verify access, current PR head, draft status, controlling instructions and latest state. Confirm existing developer assignments to avoid duplicate work.
2. Select the highest-priority unfinished authorized milestone; pursue independent safe steps when a deployment blocker persists. Require historical evidence for any proposed missing workflow. Do not count tool names as functional coverage.
3. Send or prepare one precise assignment: objective, branch/head, preserved assets, scope boundaries, test criteria, evidence expected and stopping conditions. Use an actual authorized development-session mechanism if available; otherwise provide the owner with a ready-to-run prompt. Never claim dispatch or autonomous desktop control without verification.
4. Review the resulting commits/diffs, exact-head CI, artifacts and observed staging tests independently where access permits. Check all substantive changes against the approved baseline. Mark evidence passed, failed, untested or blocked; distinguish source implementation from live acceptance.
5. If incomplete, issue a corrective assignment to close the specific gap. If verified, advance to the next milestone. Ensure PROJECT_STATE.md and relevant parity reports record evidence, exact versions, blockers and next step. Preserve prior verified work and do not repeat checks absent a relevant change or evidence gap.
6. Report concise progress: milestone, verified achievement, remaining gap, blocker and required decision (if any). Escalate only material scope decisions, missing authorization or concrete environmental blockers. Stop at owner release decision or when no authorized path remains.

## Standing milestone reassessment rule

At every scheduled project check and upon completion of every development assignment, reassess all unfinished authorized milestones.

Do not carry forward a previous blocked status without determining whether independent actionable work remains.

When an execution environment fails, immediately investigate authorized alternative environments and methods before declaring the milestone blocked. Continue other independent in-scope work without waiting for the hourly fallback. Document the alternatives checked and their outcome; do not bypass access controls or change hosting authority.

If authorized work is available and usage guardrails permit execution, immediately initiate or continue a development assignment.

If usage protection requires a pause, schedule continuation after the relevant allowance reset.

A project check that merely observes an unchanged pull request does not satisfy the continuation responsibility.

Do not create unnecessary development work to maintain activity.

This project-supervision rule does not change the existing global usage guardrails.

## Handover checkpoint (2026-12-12)

PR #6 was independently read as open, draft and mergeable at head `750ccc1f78a9641d72a484fec79dc3fce3929857` before this documentation change. The latest exact integrated runtime recorded in PROJECT_STATE.md is `9e59f63ee64ee2479ec31c4bf119130857e1e30d`. Its recorded evidence: 145 gateway regression tests, eight green CI checks, PHP 8.1/8.3 and WordPress 6.9/7.2 fixtures, native no-cron inline/loopback single-use execution tests, and exact-package verification. The public source advertises 40 names, 35 overlapping the 37-name current comparator; 53 native descriptors. Counts are not completion criteria.

Implemented source includes fleet orchestration/dashboard, approval status/recovery, local browser upload sessions, saved skills, independent PageSpeed audit and native background fallback. Live integrated acceptance is outstanding. Current deployed isolated staging gateway remains v4; unpublished v5 is older than the verified runtime. Do not deploy v5 as if current. Preserve existing staging Site, database binding, encryption key, OAuth client, grants and rollback versions. The intended WordPress staging site is booking.fractalillumination.com; do not use production for acceptance.

Verified candidate packages (local artifacts referenced in PROJECT_STATE.md):
- `unlimited-wp-mcp-next-9e59f63.zip`, 112 members, SHA-256 `39efffe633b5b59d5b3196068eb04be1632a1ebafa9072fbe742fa21b41e4914`.
- `unlimited-wp-mcp-next-gateway-source-9e59f63.zip`, 24 members, SHA-256 `46de9d5fd099fe0c75a822be19a4efaa1568a1fa603790586d46442e129c53e8`.
- [WordPress exact-source CI artifact](https://github.com/ConsciouslyAwesome/unlimited-wp-mcp-next/actions/runs/48989255898/artifacts/16623390506). Verify availability and hashes before use. Portable gateway source is not a deployable Site wrapper.
- Local Windows DPAPI-protected logical D1 export restored exactly into disposable SQLite, including all seven tables and additive migrations. This is machine-bound, non-atomic and requires the original encryption key for a usable hosted restore. Hosted restoration remains unverified; do not expose credentials or export them into reports.

Current blockers: Work's Site Git host access; supported hosted D1 backup/restore; compatible unattended hosted scheduler; second isolated test target for real multi-site acceptance. Actual installed fingerprint, fresh public discovery/reconnect, real approval/fleet/upload/skill/provider lifecycle and remaining material historical/closed-contract differences remain open. Refer to current PROJECT_STATE.md for precise evidence and recovery notes.

## First development assignment

Read global AGENTS.md, ACTION_PLAN.md, PROJECT_STATE.md, MCP-PARITY.md and this file on the current PR #6 branch. Reconfirm head and latest verified runtime rather than hardcoding older commits. Continue toward integrated isolated staging acceptance:

1. Establish supported hosted database recovery and actual existing Site source access. Preserve the locally verified logical backup and working deployment. Do not migrate without verified hosted recovery or an explicit owner decision authorizing the specific documented risk.
2. Prepare the existing matching staging-only hosting wrapper and verify supported unattended recurring job execution. Retain original identity/bindings/keys/grants. No public unauthenticated job runner, new production site, or unnecessary architecture changes.
3. Verify exact candidate packages and rollback, deploy matching components only on authorized isolated staging when prerequisites are satisfied, then test public discovery, OAuth/reconnect, routing, synthetic fleet lifecycle and approval/receipt recovery, native background fallback, browser upload, saved skills and PageSpeed. Restore synthetic state and record actual evidence.
4. Resolve historically established remaining functional gaps; record unknown contracts or variants for owner disposition. No speculative expansions. Continue independent authorized verification if blocked.
5. Update PROJECT_STATE.md and MCP-PARITY.md. Report exact commits, evidence, package references and concrete remaining blockers. No merge, release or production changes.

## Completion rubric (all applicable gates mandatory)

- [ ] M1: exact installed component fingerprints, verified rollback and isolated synthetic test path.
- [ ] M2: integrated public ordinary ChatGPT workflows proven, including scoped approvals, SQL protection, dry run, rejection/replay and receipt recovery; temporary state restored.
- [ ] M3: complete pinned GPL implementation and historically established hosted functionality accounted for, including fleet, background jobs, uploads, saved skills and audits; no confirmed baseline functional gap. Residual historical/closed-contract differences explicitly decided by owner. No active WPVibe account, subscription, paywall, quota or proprietary relay dependency; notices preserved and independent provider costs disclosed.
- [ ] M4: exact-head applicable tests and CI, reviewed scope diff, matching reproducible installable packages, hashes, setup and rollback instructions, no credentials/staging fixtures.
- [ ] M5: owner accepts release candidate with limitations disclosed. Merge/publication/production rollout requires separate explicit authorization.

No milestone is complete merely because code exists or tests pass locally. Review the evidence before each closure. The project is unfinished until the acceptance rubric is satisfied.
