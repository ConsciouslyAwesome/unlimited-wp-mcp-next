# Unlimited WP MCP Next — Action Plan

Status: owner-directed completion plan, scope clarified 2026-12-12. This document does not authorize deployment, merge, or changes beyond the owner's instructions.

## 1. Design goal (controlling requirement)

Finish a complete, independent, subscription-free functional replacement for WPVibe 1.20.5. The baseline is the entire GPL WordPress plugin at commit `62bc77ccd1c15faf766f527a7935fe32f1b227d3` **and the user-facing functional workflows of its associated hosted MCP service that existed at that baseline**, excluding vendor subscription, billing, metering and paywall management. The goal is to install and use the replacement through ordinary ChatGPT without a WPVibe account or subscription.

The product has two components: (1) preserve the complete GPL plugin's functional implementation, modifying only what independence or verified compatibility requires; (2) independently implement the hosted gateway functionality needed to reproduce the baseline workflows. The proprietary hosted server source is not in the GPL repository: do not claim it was copied or reproduce proprietary code, UI or private service credentials. Reimplement behavior from lawful source, documentation and observed interfaces. Do not redesign the product or add unrelated administrative powers.

A README inventory is insufficient: the live connector exposes 37 names, the pinned README documents 26, and 27 current names overlap with the fork. These figures are evidence, not completion criteria. Inventory the full pinned plugin and historical hosted workflows, including confirmed fleet orchestration and approval outcome/recovery. For each capability, record historical evidence, functional equivalent, verification, and any gap. Do not classify undocumented tools as later additions without evidence; resolve uncertain historical capabilities through available authoritative evidence or explicit owner disposition.

Keep GPL attribution and third-party notices. Replace necessary vendor-hosted dependencies with independent equivalents; do not access paid/private vendor services without entitlement or impersonate vendor keys. No WPVibe account, billing or proprietary hosted quota may be required for the fork's own functionality. Independent hosting/API costs or provider limits must be disclosed, not represented as eliminated.

Preserve existing accepted code and supported baseline functionality. Address only demonstrated regressions that block the WPVibe baseline replacement. Preserve existing accepted security boundaries. When the baseline contract is inaccessible, document the evidence limit; do not invent parity or expand into unrelated research.

Scope gate: every assignment, blocker and acceptance test must name the specific WPVibe 1.20.5 capability or required install/recovery operation it directly supports. Sharing a staging host with another application does not establish a dependency. Do not inspect, configure, test, or require unrelated integrations or their helpers. Evaluate the actual effects of the specific operation; use synthetic fixtures and prevent real-recipient or external-service side effects. Hold only the operation with an evidenced unresolved risk, not independent work. A verified exact-site backup and rollback addresses installation recovery; do not conflate installation with later mutating acceptance tests.

## 2. Scope and working rules

- Work from the active branch `codex/wpvibe-fork-completion`, after verifying its current head. Do not rebuild from scratch or revert to a historical ZIP.
- Read global AGENTS.md and PROJECT_STATE.md. Use the existing parity reports, migration record and test suites as evidence.
- Investigate or change only a demonstrated blocker to the stated goal or a demonstrated regression that blocks baseline functionality. Record unrelated findings as deferred.
- Exclude unrelated WordPress/site changes, additional unrelated plugins/features, functionality demonstrated to have first appeared after 1.20.5, wholesale refactoring, new admin powers, and separate commercial-builder certification.
- Staging only until owner authorizes a release/production change. Never send real customer notifications, create real charges, or modify unrelated application data for acceptance. Keep rollback artifacts and preserve existing registrations, grants and environment isolation.
- Continue through safe authorized steps without routine approvals. Stop for blocked scope changes, unavailable required evidence, or separately gated release actions.

## 3. Remaining milestones

Prioritize core WPVibe parity and independence (M3) alongside M1/M2. Continue independent core work when a specific operation is blocked.

### M1 — Reconcile actual current state
Confirm draft PR #6 head, CI evidence, installed staging runtime and gateway revisions against exact source/manifests. Determine whether installed components match the current verified candidate, using PROJECT_STATE.md rather than historical commit numbers. Verify rollback readiness and isolation appropriate to each core test before writes. Check staging gateway catalog and connection; do not treat version 2.0.1 alone as an exact build fingerprint.
**Acceptance:** exact source/build/gateway identity, known rollback, isolated synthetic test path and evidence-backed list of unfinished tests. No unrelated source changes.

### M2 — Finish the integrated staging acceptance
Use the existing verified candidate if possible. Install/replace only the mismatched component when authorized; use the matching isolated gateway package or regenerate it from the identical source if needed. If deployment access is blocked, preserve artifacts and record the precise handoff rather than redesigning the gateway.
- Verify actual ordinary ChatGPT discovery, site targeting, OAuth/reconnect and matching tool descriptions.
- Verify the corrected approval handoff, read-only SQL/CTEs, protected-state refusal, exact scoped approval, decline/expiry/alteration/replay, receipts, dry runs and uncertainty reconciliation. Exercise administrator bypass only within its existing approved scope and restore setting afterward.
- Run only outstanding or affected checks; reuse exact-build evidence when valid. Use disposable fixtures or isolated harnesses for transport faults and external side-effect tests.
**Acceptance:** outstanding required checks have observed pass/fail records tied to exact build and gateway, synthetic state restored, no unintended external side effects, no production impact. Fix only demonstrated defects in scope.

### M3 — Close the baseline parity and independence audit
Reconcile existing reports, not restart the full audit. Account for the entire pinned GPL implementation and all historically established hosted workflows, including undocumented-in-README capabilities. Reconcile every current catalog entry as baseline, later, vendor commercial-only, or unresolved; record evidence rather than guessing. Account for native descriptors/CLI entries, content/editor/builder handlers, site connection and routing, approval behavior, durable fleet/background orchestration (including multi-site update planning, progress, safe approval and recovery), image discovery and workflow guidance. Implement confirmed missing baseline functionality independently, reusing existing primitives and preserving security boundaries. Assess other unmatched hosted workflows against historical evidence; do not omit a confirmed baseline workflow merely because its exact hosted schema is unavailable. Preserve bundled source behavior. For hosted-only features/contracts, distinguish independent replacement, intentional difference, and unknown; prioritize any demonstrated missing workflow needed for the replacement. Validate live provider/update/connection behavior where practical and authorized. Record environmental limits separately from code defects.
**Acceptance:** evidence-linked matrix with every baseline capability classified; no unresolved confirmed baseline functional gap (including fleet orchestration and approval outcome/recovery), no active WPVibe account/quota/relay/signature dependency, preserved license notices, existing accepted protections retained, and owner decision on any material residual difference or unavailable hosted contract. Do not promise exact closed-service parity.

### M4 — Produce and verify the release candidate
Inspect final diff against pinned baseline and approved deviations; eliminate accidental drift. Run relevant exact-head CI and package tests (including supported PHP/WordPress fixtures, gateway, updater and routing). Produce matching installable WordPress and gateway artifacts, checksums, source commit, manifests, installation/update instructions, independent setup requirements and rollback instructions. Verify extracted package integrity and no staging-only secrets, fixtures or production seed data.
**Acceptance:** reproducible matched release bundle, green required gates, scope audit, completed parity record and clear known limitations.

### M5 — Release decision and handoff
Present the final evidence, residual differences and artifacts for owner decision. Merge, publish, deploy to production or migrate existing registrations only after separate explicit authorization. If authorized, use staged rollout, backup, ordinary ChatGPT connection and representative smoke checks, then verify rollback readiness and update state.
**Acceptance:** owner accepts the release candidate; any separately authorized rollout is verified. Stop at the approved endpoint. No next-generation feature work.

## 4. Definition of done

The complete GPL plugin functionality is preserved and the independent gateway provides the historically established WPVibe 1.20.5 functional workflows, except vendor commercial management. The matched components are installable and usable through ordinary ChatGPT without a WPVibe subscription, account, paywall or vendor quota. Exact-build verification and representative staging acceptance cover actual workflows, including confirmed fleet and approval recovery behavior; passing README coverage or unit tests alone is insufficient. There are no unresolved confirmed baseline functional gaps. Any unknown historical applicability or material residual difference must be documented and explicitly decided by the owner before release; exact proprietary implementation parity is not claimed. Release/deployment status is reported separately.

## 5. Control and review

Before closing each milestone: check actual acceptance evidence, review diff for unauthorized changes, correct only necessary deficiencies, update PROJECT_STATE.md and relevant existing parity reports. Do not silently change the design goal, scope or success criteria. “Continue” means the next unfinished authorized milestone.
