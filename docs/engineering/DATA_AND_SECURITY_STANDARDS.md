# ANTRE — DATA & SECURITY ENGINEERING STANDARDS

Version: 0.1 — Review Candidate

Governance activation: P1

Status: Accepted as Review Candidate under DSSA-001 A–D; pending independent review and final founder acceptance.

Engineering baseline: 7fd5bae7a11e802911fb924bb6495552e255d014

## 1. Purpose, authority and applicability

Establish the minimum enforceable standards for Antre's persistence, identity, authorization, cultural knowledge, media, privacy, data integrity and restoration.

This standard implements existing obligations under AGENTS.md, Engineering Governance v1.1, EA-001, TSA-001, SAA-001–008, NFR-001–004, SGR-001 A–J and SDFA-001 A–C.

Primary governance mappings:

- R07 — Persistence and State Integrity.
- R08 — Authorization and Minimal Disclosure.
- R09 — Safe Environments and Diagnostics.
- R10 — Runtime Limits and Reversible Releases.
- ER-002, ER-003, ER-004, ER-005, ER-009, ER-028, ER-031, ER-033, ER-041, ER-042 and ER-043.

Existing protections apply at the first relevant affected surface. P1 provides database-specific procedures and does not replace the approved governance baseline.

Approved decisions take precedence over proposed architecture specifications. Material conflicts suspend the affected action until resolved through the applicable founder approval.

This document does not authorize implementation, installation, external services, real data processing, destructive operations, spending, commits or deployment.

## 2. DS-01 — Identity Integrity

Maintain stable individual identity independently of professional roles, organization membership, cultural interests and commercial status.

A person may hold multiple roles and relationships without creating duplicate independent identities.

Enforce the following distinctions:

- Authentication establishes identity, not resource authority.
- Professional roles do not automatically grant ownership or representation.
- Organization membership does not automatically grant access to all organizational resources.
- Subscription entitlements do not grant cultural, intellectual-property or commercial authority.
- B2C behavioral segments are not mandatory account classifications.

Role issuance, membership changes and delegation must be authorized and revocable.

Keep personal and organizational context logically separate. Organizational functionality remains outside the approved v0.1 functional scope.

Verification: test identity stability, unauthorized role escalation, relationship termination, cross-account isolation and restricted operator access.

## 3. DS-02 — Artwork Integrity

Maintain stable artwork identity independently of ownership, representation, exhibition location and commercial availability.

Distinguish artwork authorship, custody, ownership, representation, media rights and authority to offer acquisition or rental.

Changing a commercial or professional relationship must not implicitly change artwork identity, intellectual authorship or unrelated rights.

Represent relationships and changes through explicit, attributable records.

Avoid duplicate artwork records where identity can be established. Do not merge ambiguous identities automatically.

Verification: test relationship changes, stable references, duplicate handling and unauthorized modification.

## 4. DS-03 — Contributor Sovereignty

Support independently attributable contributions by artists, curators and cultural mediators.

Preserve each contributor's identity, intellectual authorship, relevant professional role and applicable permissions.

A contributor may provide knowledge about an artwork without owning it or holding commercial representation rights.

Creation of a contribution does not authorize its publication, AI processing or commercial exploitation.

Contributor authority and rights over referenced third-party material must be established independently.

Material revisions create separately reviewable versions. An approved version must not be silently overwritten.

Preserve divergent cultural perspectives without falsely attributing a consensus.

Under SGR-001-I, v0.1 includes synthetic multi-contributor validation. Full additional professional accounts, recruitment workflows and interfaces remain deferred.

Verification: test independent authorship, unauthorized cross-author changes, version review, withdrawal and attribution.

## 5. DS-04 — Knowledge Provenance

Every eligible cultural contribution must have a stable reference and an identifiable version.

Maintain, as applicable:

- Contributor and attribution basis.
- Associated artwork, practice or exhibition.
- Source references and supporting evidence.
- Claim type.
- Review status.
- Rights and permission dependencies.
- Revision history.

Distinguish verified facts, attributed contributor statements, professional interpretations and AI-generated interpretations.

Contributor approval does not constitute factual verification.

AI-generated statements must not be attributed to an artist, curator or mediator without an actual supporting statement.

Derived cultural outputs must retain sufficient source and permission lineage to support verification and invalidation.

Where evidence is absent, insufficient or conflicting, disclose the limitation, use an authorized fallback or withhold the unsupported claim.

Verification: test missing sources, conflicting perspectives, incorrect attribution, changed versions and unsupported claims.

## 6. DS-05 — Granular Authorization

Apply deterministic, deny-by-default authorization at the trusted boundary controlling each access or action.

Evaluate the relevant combination of authenticated actor, resource, relationship, action, purpose, audience and current authorization state.

Do not trust client-supplied identity, role or permission claims without authoritative verification.

Use least-privilege database roles and separate normal application execution from migration, ownership and administrative privileges.

Where Row-Level Security is adopted:

- Test policies under actual non-privileged execution roles.
- Prevent ordinary runtime access from bypassing the intended policies through ownership, privileged membership, superuser status or BYPASSRLS.
- Verify applicable read and write policies, grants and exposed columns independently.
- Deny unintended table-wide operations and direct access paths.
- Review views, functions, triggers and privilege inheritance for unintended disclosure or authority escalation.
- Prefer invoker-context execution. Any privileged function requires justified scope, restricted execution rights and a trusted search path.

Do not treat RLS alone as proof of end-to-end authorization. Verify applicable API, media, session, cache and derived-output boundaries separately.

Use allowlisted field projections. An authorized record does not imply authorization to expose every field.

AI components must never issue grants, bypass access controls or independently execute commercial mutations.

Verification: exercise permitted and denied reads and writes, direct database access, forged actor context, privileged bypass paths and minimal field exposure.

## 7. DS-06 — Purpose-specific Rights

Represent and evaluate rights independently for applicable purposes:

- Display and publication.
- AI processing.
- Model training, when separately authorized.
- Commercial use and representation.
- Media access and reuse.

A grant must identify its relevant resource or version, authority, permitted purpose, applicable audience, validity and revocation state.

Unknown, expired, withheld or unverified rights deny the affected use.

A public contribution is not automatically eligible for AI processing. AI-processing permission is not training permission.

Review newly edited material before extending approval to its new version.

Commercial interest requires current availability, an explicit user action and an authorized recipient. It does not create a transaction or binding obligation.

Verification: test display-only, AI-eligible, withheld, expired, unknown and withdrawn grants.

## 8. DS-07 — Revocation, Concurrency and Stale State

Check current rights at relevant retrieval, media access, model dispatch, output release and commercial mutation boundaries.

Track exact source and permission dependencies for persisted or reused derived outputs.

Do not rely solely on asynchronous cache invalidation for authorization.

Use atomic current-state predicates, suitable locking or equivalent transaction mechanisms for consequential state changes.

Prevent stale writes, duplicate side effects and time-of-check/time-of-use authorization failures.

A revocation affecting an ongoing generation must prevent unauthorized subsequent release. Cancel affected processing where feasible.

An already completed external disclosure or downloaded object cannot necessarily be recalled. Document these limitations accurately and do not authorize delivery mechanisms whose residual access violates the approved revocation boundary.

After restoration, do not expose restored data until applicable current rights and revocation state have been reconciled.

Verification: test competing updates, repeated requests, revocation during retrieval and before release, stale references and restoration of previously withdrawn material.

## 9. DS-08 — Privacy and Data Eligibility

Apply the established D1–D5 classification:

D1 — Eligible Cultural Knowledge.

D2 — Professional Cultural Contributions.

D3 — Personal Cultural Context.

D4 — Sensitive Personal Context.

D5 — Identity and Confidential Data.

Apply the most restrictive applicable classification to overlapping data.

Keep identity, contact information, raw contributions, personal context and AI-eligible evidence within their respective approved boundaries.

Do not send real personal data to any model, including locally hosted or private models.

Only separately verified, rights-cleared and demonstrably non-personal projections may become eligible model inputs.

Evaluate the combined payload and metadata, not merely individual fields. Removing names or applying pseudonyms is insufficient on its own.

Preserve voluntary context selection, inspection, correction and clearing. Do not infer IQ or impose rigid cultural classifications.

Treat uploads, contributions, retrieved instructions and model outputs as untrusted content.

Before real processing, obtain approval for purpose, minimum data, recipients, processors, permitted transformations, access, retention, deletion and applicable legal and contractual requirements.

No new legal basis, retention period or external recipient is established by this standard.

Verification: test prohibited-field rejection, synthetic prompt injection, context isolation, correction, clearing and pre-capture diagnostic redaction.

## 10. DS-09 — Relational Integrity and Migrations

PostgreSQL is the approved relational database direction. Supabase remains conditional.

Use version-controlled, ordered SQL migrations with clear scope and dependencies.

Apply migrations first to an authorized disposable environment.

Use appropriate primary keys, foreign keys, uniqueness, nullability, check constraints and transactional invariants.

Make deletion and cascade behavior explicit. Preserve attribution, rights and evidence relationships according to approved lifecycle rules.

Use parameterized database operations. Validate all relevant inputs and outputs.

For repeated requests or interrupted operations, establish idempotent behavior or an explicit safe recovery procedure.

Do not silently edit previously applied migration history. Material schema corrections require a new migration or an explicitly approved recovery path.

Use transaction rollback, forward correction or verified restoration as appropriate. Do not assume every schema change is reversible.

Database constraints and privileged administrative paths must not disclose restricted information through unfiltered errors.

Verification: test fresh migration, invalid references, duplicate operations, concurrent mutations, failed migration recovery and consistent post-migration state.

## 11. DS-10 — Media Security

Keep artwork media separate from unrestricted public database projections.

Record stable media references, provenance, applicable rights and integrity evidence.

Validate authorized file types, size limits and actual content before relying on uploaded media. Avoid trusting filenames or extensions.

Exclude sensitive metadata from public or model-bound projections.

Serve protected media through a currently authorized path. Any delegated download mechanism requires explicit verification of scope, expiry and revocation behavior.

Do not equate public access to an image with permission to process, reproduce or train on it.

Use optimized derivatives when suitable and authorized, without compromising artwork integrity or misleading users about the original.

Keep originals, previews, derivatives and contextual synthetic imagery distinguishable.

Verification: test unauthorized media access, stale links, mismatched files, withdrawn rights, integrity checks and restoration.

## 12. DS-11 — Portability, Restoration and Lifecycle

Maintain a practical path to export and restore Antre-controlled data and authorized media without dependence on proprietary provider-only representations.

For the synthetic prototype, verify restoration into a separate authorized environment.

Include the relevant schema, records, role and permission configuration, artwork media, contributor attribution, version references and derivation dependencies.

A single database dump is not sufficient evidence of complete restoration. Account for applicable cluster-level roles and separately stored media.

Inspect restoration inputs and use only trusted, authorized artifacts.

Compare restored identities, relationships, rights, source references and media integrity against the approved expected state.

Repeat relevant authorization and revocation tests after restoration.

Keep backup access restricted. Do not claim immediate deletion from all backups or prior disclosures without verified evidence.

Production backup schedules, recovery objectives, retention and deletion procedures require separate risk-based decisions before the applicable release gate.

Verification: demonstrate coherent synthetic export and restoration, integrity comparisons, denied-access preservation and cleanup.

## 13. DS-12 — Safe Environments and Capital Preservation

Default to local, isolated, synthetic environments and zero incremental cash expenditure.

Use the simplest viable implementation.

For the first SPIKE-002 increment, use native PostgreSQL on Windows and SQL-first validation under SDFA-001.

The exact PostgreSQL version, source, package integrity, installation method, temporary storage, execution and cleanup procedure require applicable approval.

Do not connect to unrelated existing databases.

Use a separately identifiable disposable cluster and distinct least-privilege test roles.

Verify actual listening interfaces. Default to loopback. LAN or external exposure requires separate authorization.

Use controlled synthetic credentials and fixtures. Do not place secrets or personal data in source, reports, model inputs or logs.

Establish bounded execution, connection and statement limits where relevant. Verify safe shutdown and resource cleanup.

Do not introduce a driver, ORM, Docker, WSL, hosted Supabase, vector database or additional infrastructure without demonstrated need and applicable approval.

Preserve persistent npm lifecycle safeguards and verify effective settings before relevant dependency operations.

BA-002-C remains an unresolved vulnerability. SDFA-001-A permits only the explicitly bounded synthetic SQL prototype after P1 acceptance, without invoking Expo fingerprinting. Reassess at prototype completion or the first applicable earlier trigger, including compatible remediation, changed exposure or an existing acceptance boundary.

Before any hosted service activation, verify eligibility, covered services, credit expiry, spending controls, residual billing exposure and shutdown behavior. No automatic paid upgrade or recharge.

Record actual incremental cash cost separately from normalized operating cost.

Verification: inspect environment boundaries, approved prerequisites, listeners, privileges, sanitized diagnostics, resource limits, cleanup and expenditure.

## 14. SPIKE-002 — Synthetic Verification Protocol

Use the approved synthetic multi-contributor direction while preserving EA-001.

The proposed fixture includes two unrelated artists, a curator, a cultural mediator, two cultural explorers, a scoped operator and three fictional artworks. Exact fixture size may be adjusted for coverage and efficiency without changing the functional product scope.

Include independently attributed contributions to the same artwork, divergent interpretations, separate display and AI grants, withheld or unknown rights, a revoked grant, a derived output, and authorized and unauthorized media references.

### TVG-05 — Authorization and isolation

Verify allowed access and denied cross-account reads and writes under distinct non-privileged identities.

Test role escalation, scope restrictions, unauthorized contributor modification, minimal disclosure and commercial authority boundaries.

### TVG-06 — Independent usage permissions

Exercise display-only, AI-eligible, withheld, unknown and expired permissions.

Confirm that reviewed content, public visibility and professional identity do not independently authorize additional uses.

### TVG-07 — Revocation and derivations

Verify rights withdrawal, stale references, concurrent authorization changes and derived-output invalidation.

Test retrieval-time and release-time checks at each implemented boundary. Mark unimplemented media delivery, API, model and dialogue boundaries separately.

### TVG-08 — Export and restoration

Restore representative schema, records, rights and media into a separate authorized test environment.

Compare expected integrity, attribution, permissions and relevant content hashes.

Re-exercise applicable authorization and revocation cases after restoration.

### Evidence limits

SQL-first tests establish only the database-level properties actually exercised.

They do not establish end-to-end identity integration, API authorization, protected media delivery, live ACIE behavior, hosted Supabase suitability or production readiness.

Do not close a complete TVG gate while a required boundary remains unimplemented or untested.

## 15. Evidence, Acceptance and Change Control

For every required test, record:

- Requirement and applicable gate.
- Environment and versioned inputs.
- Intended actor and operation.
- Expected result and observed result.
- Evidence reference and execution status.
- Remaining limitations and residual risks.

Use PASS, FAIL, BLOCKED and NOT RUN accurately.

A denied-access test passes only when the intended restriction is demonstrated without unintended disclosure or side effects.

A successful command is not sufficient evidence that the underlying requirement has passed.

Keep sanitized, proportionate evidence. Avoid real data, secrets and unnecessary diagnostic content.

Independent review must verify preservation of existing governance, coverage of applicable requirements, approval boundaries, implementation feasibility and explicit evidence limits.

Founder acceptance follows the required independent review.

Risk acceptance and deferral remain separate from technical remediation and gate closure.

## 16. Canonical References

Internal authority:

- AGENTS.md — Antre Engineering Governance v1.1.
- docs/engineering/GOVERNANCE_REGISTER.md.
- docs/engineering/DEVELOPMENT_WORKFLOW.md.
- docs/STRATEGIC_DECISION_LOG.md.
- docs/MVP_SCOPE.md.
- docs/ARCHITECTURE_DECISIONS.md.
- docs/SYSTEM_ARCHITECTURE.md.
- docs/PRIVACY_AI_ARCHITECTURE.md.
- docs/ACIE_SPECIFICATION.md.
- docs/IMPLEMENTATION_PLAN.md.
- SGR-001 A–J, SRR-001 and SDFA-001 A–C.

External technical references:

- PostgreSQL Row Security Policies: https://www.postgresql.org/docs/current/ddl-rowsecurity.html
- PostgreSQL CREATE FUNCTION and function privilege considerations: https://www.postgresql.org/docs/current/sql-createfunction.html
- PostgreSQL logical export and restoration: https://www.postgresql.org/docs/current/app-pgdump.html

External documentation informs implementation but grants no implementation authority. Verify the documentation corresponding to the exact selected PostgreSQL version before execution.

## 17. Activation Checkpoint

Before SPIKE-002:

1. Complete independent review and founder acceptance of P1.
2. Synchronize applicable approved strategic and engineering documentation.
3. Record the bounded SDFA-001-A risk acceptance.
4. Obtain exact PostgreSQL installation and integrity-verification approval.
5. Obtain approval for the disposable prototype, its execution boundaries and cleanup.
6. Confirm current Codex usage availability and define bounded recovery checkpoints.

Until these conditions are met, SPIKE-002 execution is not authorized.

SPIKE-001 and all unresolved native readiness conditions remain open.

## Archive checkpoint — 3 December 2026

DSSA-001 A–D: accepted for review and synchronization only. Contextual governance loading must preserve all applicable protections. No installation, runtime validation, repository modification, commit, push or expenditure is authorized by this archival record.

Approved strategic record: https://docs.google.com/document/d/15j3YelfyYkLeoWtDeZeYXoJCSpx6hz6nkMZlEEUANeo/edit

Intended repository destination: docs/engineering/DATA_AND_SECURITY_STANDARDS.md. Independent review and final founder acceptance remain pending. This archival copy preserves the proposed standard with an updated status line and this traceability note.

## H038 source and approval record

Engineering Handoff 038 §§3–4 records DSSA-001 A–D and identifies this source as the Google Docs export of the accepted P1 review candidate. The local DOCX is titled *Antre — Data & Security Engineering Standards P1 v0.1 — Review Candidate.docx*. Its SHA-256 is `9db43d82089c12e55b3af039156ffea1879433d872175fa33e9a429d80adec88`. The [P1 source document](https://docs.google.com/document/d/1aEjTHseEbXdDynvkqiQxP63odeScfhoyoHtofrgJrtI/edit) is also identified by the ARM-001 and STB-002 sources. The H038 CP1 founder authorization covers this Markdown transcription and its traceability notes.

- **PASS — Local structural verification.** The export contains sections 1–17, DS-01–12, TVG-05–08, evidence limitations, activation prerequisites and the 3 December 2026 archival checkpoint.
- **NOT RUN — Comparison with the original online Google Docs document.** The digest identifies the local export. Byte identity with the original chat draft is unverified.
- **H039 reconciliation — SRR-001.** Section 16 preserves the source reference as written. H038 identified no corresponding repository decision record and assigns no authority to that reference. Reconcile it independently before relying on it.

The [governance register](GOVERNANCE_REGISTER.md#h038--secure-data-preparation-decisions) records the approval scope. H039 independent review and final founder acceptance remain required before P1 activation.

## H039-R1 v0.1 — SRR-001 reconciliation note

H039-04 identified the reference preserved in §16 in the [approved strategic record, SRR-001 reconciliation dispositions](https://docs.google.com/document/d/15j3YelfyYkLeoWtDeZeYXoJCSpx6hz6nkMZlEEUANeo/edit). The [strategic decision log](../STRATEGIC_DECISION_LOG.md#srr-001--strategic-reconciliation-reference) indexes the 13 dispositions and preserves RRC-03, RRC-04 and RRC-05 as open. The H038 observation above records the unresolved reference at that earlier checkpoint. The strategic record confers no new engineering execution, public data-room change or release authority.

The original P1 text and H038 provenance are preserved. Comparison with the original online P1 document remains **NOT RUN**. This amendment is a review candidate pending H039-R2 targeted independent reverification and final founder acceptance. P1 remains inactive.

## H040 acceptance status

P1 received final founder acceptance on 3 December 2026. Controlled governance activation follows H040. H039-R2 independently verified online P1 fidelity for all 235 nonempty paragraphs against the approved DOCX and the Markdown source body. The earlier NOT RUN observations remain historical checkpoint evidence. [P1-FA-001](GOVERNANCE_REGISTER.md#p1-fa-001--final-documentary-acceptance) records the decision and its boundaries.
