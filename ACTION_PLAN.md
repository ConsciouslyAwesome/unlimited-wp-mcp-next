# Unlimited WP MCP Next — Action Plan

Status: owner-directed completion plan, scope clarified 2026-12-11. This document does not authorize deployment, merge, or changes beyond the owner's instructions.

## 1. Design goal (controlling requirement)

Finish an independent, no-WPVibe-subscription implementation of WPVibe. Preserve the capabilities and practical workflows of the GPL WPVibe 1.20.5 baseline (commit `62bc77ccd1c15faf766f527a7935fe32f1b227d3`) using independently operated software and services. The goal is a usable replacement, not greater administrative power, a redesigned product, or a feature expansion.

Keep GPL attribution and third-party notices. Replace necessary vendor-hosted dependencies with independent equivalents; do not access paid/private vendor services without entitlement or impersonate vendor keys. No WPVibe account, billing or proprietary hosted quota may be required for the fork's own functionality. Independent hosting/API costs or provider limits must be disclosed, not represented as eliminated.

Preserve existing accepted code without reopening separate integration projects. Amelia-specific development, compatibility investigation, isolation setup and appointment acceptance are outside this project's completion criteria. Do not remove existing adapter code; address only demonstrated regressions that block the WPVibe baseline replacement. Preserve supported baseline functionality and existing accepted security boundaries. When the baseline contract is inaccessible, document the evidence limit; do not invent parity or expand into unrelated research.

## 2. Scope and working rules

- Work from draft PR #5, branch `codex/pr4-amelia-integration`, after verifying its current head. Do not rebuild from scratch or revert to a historical ZIP.
- Read global AGENTS.md and PROJECT_STATE.md. Use the existing parity reports, migration record and test suites as evidence.
- Investigate or change only a demonstrated blocker to the stated goal or a demonstrated regression that blocks baseline functionality. Record unrelated findings as deferred.
- Exclude Amelia-specific development and acceptance, Healing Room Bridge development, unrelated WordPress/site changes, additional plugins/features, later WPVibe releases, wholesale refactoring, new admin powers, and separate commercial-builder certification.
- Staging only until owner authorizes a release/production change. Never send real customer notifications, create real charges, or mutate real appointments for acceptance. Keep rollback artifacts and preserve existing registrations, grants and environment isolation.
- Continue through safe authorized steps without routine approvals. Stop for blocked scope changes, unavailable required evidence, or separately gated release actions.

## 3. Remaining milestones

Prioritize core WPVibe parity and independence (M3) alongside M1/M2. Continue independent core work despite unrelated integration blockers; do not treat deferred appointment-specific tests as release gates.

### M1 — Reconcile actual current state
Confirm PR #5 head, CI evidence, installed staging runtime and gateway revisions against exact source/manifests. Determine whether the reported installation of 66ddc82 is the same verified artifact. Verify rollback readiness and isolation appropriate to each core test before writes; appointment-specific isolation is not a core prerequisite. Check staging gateway catalog and connection; do not treat version 2.0.1 alone as an exact build fingerprint.
**Acceptance:** exact source/build/gateway identity, known rollback, isolated synthetic test path and evidence-backed list of unfinished tests. No unrelated source changes.

### M2 — Finish the integrated staging acceptance
Use the existing verified candidate if possible. Install/replace only the mismatched component when authorized; use the matching isolated gateway package or regenerate it from the identical source if needed. If deployment access is blocked, preserve artifacts and record the precise handoff rather than redesigning the gateway.
- Verify actual ordinary ChatGPT discovery, site targeting, OAuth/reconnect and matching tool descriptions.
- Verify the corrected approval handoff, read-only SQL/CTEs, protected-state refusal, exact scoped approval, decline/expiry/alteration/replay, receipts, dry runs and uncertainty reconciliation. Exercise administrator bypass only within its existing approved scope and restore setting afterward.
- Run only outstanding or affected checks; reuse exact-build evidence when valid. Use disposable fixtures or isolated harnesses for transport faults and external side-effect tests.
**Acceptance:** outstanding required checks have observed pass/fail records tied to exact build and gateway, synthetic state restored, no leakage of notifications/payments/calendars/webhooks, no production impact. Fix only demonstrated defects in scope.

### M3 — Close the baseline parity and independence audit
Reconcile existing reports, not restart the full audit. Account for all documented baseline public workflows, native descriptors/CLI entries, content/editor/builder handlers, site connection and routing, approval behavior, updater/deferred jobs, image discovery and workflow guidance. Preserve bundled source behavior. For hosted-only features/contracts, distinguish independent replacement, intentional difference, and unknown; prioritize any demonstrated missing workflow needed for the replacement. Validate live provider/update/connection behavior where practical and authorized. Record environmental limits separately from code defects.
**Acceptance:** evidence-linked matrix with every baseline capability classified; no unresolved demonstrated blocking functional regression, no active WPVibe account/quota/relay/signature dependency, preserved license notices, existing accepted protections retained, and owner decision on any material residual difference or unavailable hosted contract. Do not promise exact closed-service parity.

### M4 — Produce and verify the release candidate
Inspect final diff against pinned baseline and approved deviations; eliminate accidental drift. Run relevant exact-head CI and package tests (including supported PHP/WordPress fixtures, gateway, updater and routing). Produce matching installable WordPress and gateway artifacts, checksums, source commit, manifests, installation/update instructions, independent setup requirements and rollback instructions. Verify extracted package integrity and no staging-only secrets, fixtures or production seed data.
**Acceptance:** reproducible matched release bundle, green required gates, scope audit, completed parity record and clear known limitations.

### M5 — Release decision and handoff
Present the final evidence, residual differences and artifacts for owner decision. Merge, publish, deploy to production or migrate existing registrations only after separate explicit authorization. If authorized, use staged rollout, backup, ordinary ChatGPT connection and representative smoke checks, then verify rollback readiness and update state.
**Acceptance:** owner accepts the release candidate; any separately authorized rollout is verified. Stop at the approved endpoint. No next-generation feature work.

## 4. Definition of done

The independent replacement is installable and usable through ordinary ChatGPT; the approved WPVibe baseline workflows are retained or independently implemented, demonstrated blockers resolved, existing accepted code and control-plane behavior preserved, and no WPVibe subscription required. Exact-build verification and staging acceptance support these claims. Remaining limitations are explicitly accepted by the owner. Release/deployment status is reported separately.

## 5. Control and review

Before closing each milestone: check actual acceptance evidence, review diff for unauthorized changes, correct only necessary deficiencies, update PROJECT_STATE.md and relevant existing parity reports. Do not silently change the design goal, scope or success criteria. “Continue” means the next unfinished authorized milestone.
