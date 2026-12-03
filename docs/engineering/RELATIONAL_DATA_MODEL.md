# ANTRE — RELATIONAL DATA MODEL

ARM-001 | v0.1 | Review Candidate | 3 December 2026

Engineering baseline: `7fd5bae7a11e802911fb924bb6495552e255d014`.

## 1. Authority, objectives and boundaries

This is a proposed logical design, not an approved physical database schema, migration, or implementation authorization. It elaborates SAA-003–007, EA-001, SGR-001 A–J, SDFA-001 A–C, DSSA-001 A–D and PGPA-001. P1 remains a review candidate pending independent review and final founder acceptance. Existing active protections are binding. The installed PostgreSQL 17.12 Windows service was reported and visually confirmed Stopped/Manual; installation provenance, runtime security and isolated test-cluster readiness are not established. The Express installer differs from the preferred portable distribution. Do not start that service or reuse its initialized cluster in this proposal. No new dependency, cloud service, cost, real data, API, model, migration, commit or push is authorized.

Design objectives: preserve stable cultural identities; independent, versioned contributions; claim-level epistemic distinctions; purpose-specific rights and accountable authorization; privacy eligibility; derived-output lineage; revocation and restoration integrity. Keep the integrated v0.1 product loop intact. SQL-first SPIKE-002 examines these data properties before application integration. Synthetic curator/mediator records do not extend real participant recruitment or interfaces.

## 2. Architecture and data boundaries

Use one PostgreSQL database per isolated test environment; proposed logical namespaces: identity, knowledge, access, context, reasoning, commercial, operations. Namespace organization is not a security boundary by itself. Use database privileges, scoped policies, and server-side checks. Keep business domains independent of delivery frameworks and provider-specific IDs. Preserve the existing shared modular monolith; do not introduce a graph database, embeddings, vector indexes, ORM, driver or new service for the first SQL-only increment.

Separate stable identifiers from mutable attributes. The identity domain links authenticated accounts to scoped roles and relationships; the knowledge domain owns cultural records, not account credentials. The access domain evaluates the actor/resource/action/purpose/audience and current authority; rights over intellectual property and runtime access policies are independent. The context gateway permits only explicitly eligible non-personal, rights-cleared model input; no raw D2/D3, D4/D5, account identifiers or credentials in models, including local models. ACIE owns derivation lineage, not permission mutations. Commercial interest remains distinct from transactions. Operational measures contain allowlisted non-sensitive fields only.

## 3. Logical conventions (proposed)

- Use opaque UUID primary keys for domain identities, with version numbers unique per parent. External authentication identifiers are mapped separately when integration is authorized. Use fixed synthetic IDs for reproducible SQL fixtures. No extension is required merely to create fixture IDs.
- Use typed foreign keys, explicit NOT NULL, CHECK and UNIQUE constraints; composite foreign keys where a child must refer to the correct parent. Use timestamptz for lifecycle/validity times and a consistent UTC comparison. Use explicit half-open validity intervals [start, end). No floating-point money if later billing is approved.
- Separate immutable reviewed content versions from current lifecycle state. Append a new version on substantive revision. History is access-restricted, subject to approved retention/deletion; not perpetual storage. Do not hard-delete or cascade-delete rights or provenance accidentally.
- Do not use free-form JSON as the authority for identities, permissions, source linkage or commercial state. JSON may hold a versioned, validated non-authoritative projection if justified. Use indexes only for actual FK, eligibility, ownership, active-state and lineage paths.
- Use bounded transactions, explicit optimistic versions or locks, stable lock ordering and consistent retries. Migration/owner roles are distinct from runtime roles. SQL errors must not leak protected record existence through exposed interfaces.

## 4. Target conceptual model

| Domain | Entities / capabilities | Activation boundary |
|---|---|---|
| Identity | Account, Profile, Invitation, ScopedRole, Relationship, Organization, membership | Individual invited identities first; full organization and professional workflows later |
| Knowledge | Artwork, ArtworkVersion, ArtworkRelationship, MediaAsset, Contribution, ContributionVersion, Claim, SourceVersion, ClaimEvidence, CulturalConcept/Connection | Work-linked evidence first; practice, exhibition, cross-domain connection representation only when justified |
| Access | ScopedAuthority, PurposeGrant, Publication, PublicationItem, privacy eligibility and revocation | Synthetic version-specific rights and isolation first |
| Context | Voluntary CulturalContext, ContextVersion, BoundedSession; later OrganizationalContext | Minimal personal preferences and one follow-up under EA-001; no durable session memory by default |
| Reasoning | EligibleEvidenceProjection, DerivedOutput, OutputEvidenceLink, OutputGrantLink | Synthetic lineage before live AI; retention conditional; cultural graph and evaluation experiments later |
| Commercial | Availability, InterestSignal, separate contact authorization | Purchase/rent interest only; no order, payment, contract, subscription or automatic contact |
| Operations | MutationReceipt, sanitized test evidence and bounded measurements | Add at first applicable mutation or measurement; no raw payload logs |

Later entities are architecture options, not table creation instructions. Real ownership history, co-authorship, organization delegation, full professional workflows, subscription entitlements, exhibition catalogs, external source ingestion and collaborative editing remain subject to explicit design and scope decisions.

## 5. SPIKE-002 candidate logical relations

The following 19 relations are a bounded design inventory, not a mandatory table count. Implement only those needed for the approved test increment; decide physical decomposition during independent review. Types and field sets are logical, with audit/validity metadata omitted where self-evident. PK = primary key; FK = foreign key; UQ = unique.

| Relation | Keys and essential fields | Integrity / purpose |
|---|---|---|
| account | account_id PK; state | Synthetic stable identity; active status is required for allowed action; no email/password columns in fixture tables |
| actor_scope | scope_id PK; account_id FK; role, allowed_action, scope_kind, typed scope target, validity, state | Verified scoped operator or professional capability; role alone does not grant resource control. Avoid unrestricted polymorphic target IDs. |
| artwork | artwork_id PK; state, current_version reference | Stable work identity; current-version pointer must belong to same artwork |
| artwork_version | artwork_version_id PK; artwork_id FK; version_no; title, safe descriptive fields, review state; UQ(parent, version_no) | Draft/reviewed versions; stable work survives representation change |
| artwork_authority | authority_id PK; artwork_id FK; account_id FK; authority_kind, scope, verification_basis, validity, state | Separate custody, asserted authorship, verified delegation and commercial authority; never infer one from another |
| media_asset | media_id PK; artwork_version_id FK; immutable asset reference, digest, size, content type, state | Private synthetic bytes outside public projection; digest and mapping required for restore; no arbitrary filesystem path exposure |
| contribution | contribution_id PK; artwork_id FK; contributor_id FK; contribution_kind, state | Independent attributable contributor; contributor must be authorized for contribution operation, not necessarily own the work |
| contribution_version | contribution_version_id PK; contribution_id FK; version_no, content, review state; UQ(parent, version_no) | Restricted D2; reviewed content version is immutable; new grant must be assessed for a new version |
| claim | claim_id PK; contribution_version_id FK; claim_kind, statement, verification status | Distinguish attributed statement, professional interpretation and factual assertion; verified fact requires independent evidence |
| source_version | source_version_id PK; stable source reference + version_no, provenance, reference, verification metadata | Synthetic documented evidence; source identity and version unique; third-party evidence permission tracked separately where applicable |
| claim_evidence | claim_id FK; source_version_id FK; relation_kind; composite PK | Many-to-many support, contradiction or context; linking does not imply factual verification |
| resource_version | resource_version_id PK; exactly one typed FK to artwork_version, media_asset, contribution_version or source_version | Candidate typed registry for grants and lineage. Exactly-one CHECK and unique target FKs; no dangling type/id pointers; no generic write surface. Consider separate typed grant tables if simpler. |
| purpose_grant | grant_id PK; resource_version_id FK; verified authority reference, purpose, audience, validity, state, revision | Grant exact reviewed version and purpose; revoked/expired/unknown denies affected use. Authority may need typed contributor or media/source evidence, not merely artwork custody. |
| publication | publication_id PK; artwork_version_id FK; audience, state, revision | Publication is separate from rights grant; selects exact reviewed work version; withdrawn is not deleted |
| publication_item | publication_id FK; resource_version_id FK; composite PK | Explicit selected contributions/media; enforce work association and current eligible display rights |
| eligible_projection | projection_id PK; resource_version_id FK; reviewed non-personal payload, approval evidence, state | Synthetic projection only; final payload and combined metadata verified; no real person records, internal attribution stays private |
| derived_output | output_id PK; state, synthetic output or digest, creation timestamp | Simulated lineage fixture, not a real AI output; live retention conditional |
| output_evidence | output_id FK; resource_version_id FK; projection_id FK where applicable; composite key | Exact evidence version(s), including media if used; enforce that projection corresponds to source |
| output_grant | output_id FK; grant_id FK; observed_grant_revision; composite PK | Record every applicable grant dependency and revision; deny reuse or release when changed without successful revalidation |

The resource registry is an explicit design proposal. Only typed FKs are acceptable; a generic resource_type/resource_id pair without enforceable referential integrity is rejected. Grant authority must be proven for the actual target and purpose, not by the mere existence of an actor_scope row. Physical SQL should not encode all future resource kinds prematurely. A minimal fixture may represent public projection eligibility without any model invocation. Synthetic source and media rights remain separate from contributor rights. No rights or policy state is inferred from absence of a deny record.

## 6. Next integrated v0.1 increment — not first SQL prototype

| Logical relation | Key invariants |
|---|---|
| artist_profile | zero/one independent artist profile per participating account; profile fields allowlisted; no transfer of rights on edit |
| context_version / context_topic | optional voluntary topics; one active version per account; scope and clearing; no real personal data passed to AI |
| bounded_session | actor + selected work + context reference; one accepted follow-up with retry deduplication; prefer ephemeral content unless persistence approved |
| availability | one current status per artwork and option (purchase/rental); versioned authorization and offer state |
| interest_signal | actor, work, option, recipient scope, confirmation basis, state; at most one active per actor/work/option; withdrawal allowed even if availability ends; recipient gets minimum authorized fields |
| mutation_receipt | actor, operation, scoped idempotency key and request fingerprint; same request repeats result, mismatched key denies; retention requires approval |
| operational_measure | outcome, bounded timing, usage, error class; no raw text, contact data, secrets or prompts |

Separately authorized contact follow-up is not implicit in interest confirmation. If implemented later it needs a separate permission record and disclosure basis. No payment or completed transaction records required by EA-001. Use real provider/authentication data only after the applicable gates and approvals. Do not turn behavioral personas or cultural intelligence into fixed account-level labels or IQ scores.

## 7. Authorization and lifecycle

For each operation, check active authenticated actor (synthetic SQL login in first increment), verified scoped action authority, exact resource/version, requested purpose, audience, all relevant grants and current validity/revocation. Deny missing/ambiguous conditions. A contributor may create/revise their own permitted contribution, but cannot modify the artwork or another contributor by virtue of that role. A rights holder or delegate may grant only the rights for which authority is established. Publication, AI and commercial representation are independent. No AI actor can grant rights or commit commercial mutations.

SQL test design: distinct nonprivileged LOGIN roles mapped to fixed synthetic actors through trusted role mapping, no caller-set session variable as sole identity proof, no membership allowing SET ROLE to another actor, no owner/superuser/BYPASSRLS for normal tests. Revoke unnecessary PUBLIC grants and schema CREATE; review default privileges, RLS policy composition and field projections. Where RLS is used test SELECT and INSERT/UPDATE/DELETE checks, plus direct access to tables/views/functions; do not expose raw restricted tables to clients. A role mapping for this prototype is not a production authentication design. When the application is integrated, validate trusted session-to-actor binding and pool isolation independently.

Rights: separate display, AI processing, model training and commercial permissions; choose precise audience, resource and authority. Require reviewed content and appropriate publication state for display; require verified non-personal projection and independent source/media permissions for AI. No training authorized. For derived output release, verify all intended display and processing/derivation rights relevant to that output, current audience and privacy eligibility. Unknown/expired/revoked/withheld grants fail closed. Keep restricted attribution and source lineage accessible only to authorized internal operations. Do not store raw personal content in diagnostics.

Concurrency: grant mutation and release decision must use compatible transaction/lock or revision protocols on the same governing records, with stable lock order for multiple grants. Define and test serialization point; a mere pre-check is insufficient. SQL-only release is simulated; actual API/network handoff needs separate race tests. Do not promise recall of already delivered bytes. Recheck before dispatch and release, cancel work where feasible and deny stale release. Recompute or discard affected output only after valid reauthorization; no shared restricted output cache. A context correction/clear invalidates associated personalization reuse when that increment is implemented.

## 8. SQL-first test and restore contract

Proposed fixtures: two artists, one curator, one mediator, two invited explorers and one scoped operator; three fictional works; distinct reviewed contributions on the same work, independent source rights, one display-only contribution, one revoked contribution, missing/expired grant, simulated derived output and protected synthetic media. Adjust only for necessary coverage. Do not use actual names, user records, licensed artworks or real account credentials.

| Gate | Required database evidence | Deferred evidence |
|---|---|---|
| TVG-05 | Allowed and denied operations under actual nonprivileged roles, forged identity/privilege denial, field projection and cross-author isolation | Real authentication, API and media transport |
| TVG-06 | Independent grants with valid, missing, expired, withheld and revoked cases; version mismatch; source/media restrictions; non-personal projection guard | Live model payload and actual product publication |
| TVG-07 | Two-session interleavings, atomic stale-state denial, output lineage revalidation, repeated mutation behavior | Actual dispatch, response release, media URLs and follow-up races |
| TVG-08 | Export and restore into a separate authorized environment; compare canonical record keys, references, roles/grants, policy behavior and synthetic media digests | Hosted/provider migration, production recovery and retention policy |

Restore must reconcile current revocations before any exposure. Test backup created before withdrawal and restored after withdrawal; require a current authorized revocation record or keep affected data blocked. Export schema/data, necessary role definitions and policy configuration separately as appropriate, plus synthetic media manifest and bytes. Never export unrelated databases or password hashes. Run negative tests after restore; a successful import alone is not PASS. Verify cleanup only for explicitly authorized disposable paths. No physical SQL, runtime tests or restore executed in this design phase.

## 9. Phased physical design and open decisions

1. Review and approve this logical direction, not implementation.
2. H038 documentation synchronization and H039 independent review, final P1 acceptance and separately authorized H040 publication. Resolve installer deviation and verify exact runtime source/integrity before relying on installed binaries; existing Windows service remains stopped/manual.
3. Approve bounded disposable primary/restore environments, paths, port, authentication, execution limits and cleanup. Use SQL only; no Expo fingerprinting. BA-002-C remains unresolved; SDFA-001 bounded acceptance only after P1 and within its expiry conditions.
4. Approve physical schema and SQL test protocol after identifying minimal tables/constraints and authorization boundaries; run separately authorized migrations and tests. Stop on material discrepancy or failed gate.
5. Only after evidence justifies it, select application driver, identity adapter, protected media mechanism, context/interest integration, and later ACIE adapter. Supabase remains conditional.

Open design issues: exact authority representation for each resource kind, RLS vs explicit trusted access path per operation, transaction strategy for release, projection review workflow, exact media storage and restoration format, data retention and deletion, stable account mapping and real identity transport. No future table count, production scaling target, index budget, or data retention period approved. The schema must evolve with evidence rather than speculative future requirements.

## 10. Traceability and acceptance

DS-01/02/03 → identity, artwork, independent contributions; DS-04 → version/claim/evidence; DS-05/06 → scoped authority, rights, publication; DS-07 → output dependencies and current-state checks; DS-08 → eligible projection and restricted context; DS-09 → typed FKs, migrations and transactions; DS-10 → private media; DS-11 → restore; DS-12 → local-first bounded cost and safety. Preserve all applicable AGENTS.md controls and original TVG statuses. None of TVG-05–08 has passed on this design alone.

Sources: [System Architecture](https://github.com/pasculeamarius-27/antre_M/blob/7fd5bae7a11e802911fb924bb6495552e255d014/docs/SYSTEM_ARCHITECTURE.md); [MVP Scope](https://github.com/pasculeamarius-27/antre_M/blob/7fd5bae7a11e802911fb924bb6495552e255d014/docs/MVP_SCOPE.md); [Privacy & AI Architecture](https://github.com/pasculeamarius-27/antre_M/blob/7fd5bae7a11e802911fb924bb6495552e255d014/docs/PRIVACY_AI_ARCHITECTURE.md); [P1 Review Candidate](https://docs.google.com/document/d/1aEjTHseEbXdDynvkqiQxP63odeScfhoyoHtofrgJrtI/edit); [SGR-001](https://docs.google.com/document/d/15j3YelfyYkLeoWtDeZeYXoJCSpx6hz6nkMZlEEUANeo/edit). Logical design derived from these sources; exact keys, decomposition and SQL role mapping are new proposals. No external service or technical validation performed.

## H038 source and approval record

Source: `Antre_Relational_Data_Model_ARM-001_v0.1.md`, SHA-256 `8d1248e18d327c2ebac971f8f8635601744ed268f1fcbb6e3ef69da92f72a833`. Engineering Handoff 038 §§3–4 records ARM-001 A–G as founder-approved review-candidate directions. The H038 CP1 founder authorization covers synchronization of this document. The independently reviewed physical design, prototype scope and execution require separate approval.

| Decision | Approved review-candidate direction |
|---|---|
| A | Maintain stable cultural identity across changes to representation and commercial relationships. |
| B | Preserve independent, versioned and attributable knowledge contributions. Curator and cultural mediator participation is synthetic within EA-001. |
| C | Track granular, purpose-specific rights and the authority behind each grant. |
| D | Preserve ACIE lineage from derived output to source versions and applicable permissions. |
| E | Evolve the relational model progressively using the minimum justified design. |
| F | Validate first with SQL and native PostgreSQL utilities. |
| G | Preserve capital with local-first infrastructure and zero incremental cash expenditure. |

See the [P1 review candidate](DATA_AND_SECURITY_STANDARDS.md), [STB-002 test blueprint](SPIKE_002_TEST_BLUEPRINT.md), and [governance register](GOVERNANCE_REGISTER.md#h038--secure-data-preparation-decisions). H039 independent review remains pending. Reconsider the proposed logical design if validation exposes an integrity, authorization, privacy, portability or cost issue.

## H039-R1 v0.1 — Logical design amendment candidate

The founder's H039-R1 CP1 approval covers this documentation amendment. The original source and its digest above remain the historical ARM-001 record. H039-R2 targeted independent reverification and final founder acceptance remain pending. The [STB-002 amendment](SPIKE_002_TEST_BLUEPRINT.md#h039-r1-v01--test-assertion-amendment-candidate) maps these invariants to the existing test cases.

### H039-05 — Authorization and derivation integrity

Applies to ARM-001 §§5 and 7 and P1 DS-05–07.

- Establish the grant issuer's verified authority for the exact resource and version, requested purpose, applicable audience and validity interval. Check current authority of the issuer, the grant and the relevant actor or relationship at the enforcement boundary. Each applicable authorization condition must hold. Contribution rights are independent. An artist, curator or mediator may act only within authority established for their own contribution or an explicitly verified delegation. Contributor status alone grants no authority over another contribution, the artwork, its media, or its commercial use.
- Establish the complete required dependency set through trusted, independently verifiable evidence of the versions and inputs actually used, including applicable claims, sources and media, and through trusted rules that determine the governing grants, authority, scope, audience and validity for those inputs. Determine the expected set independently of the already recorded links. Verify the recorded manifest against that set and bind the result to the corresponding derivation. A model's description of its inputs is untrusted and cannot establish completeness or replace evidence. AI has no authority over permission decisions.
- Recheck the relevant current state, including dependency completeness, before dispatch, release and authorization-dependent persistence where applicable. Missing, incomplete, stale or unverifiable evidence denies the affected action. Grant withdrawal, issuer authority loss, audience restriction, version changes and expiry invalidate affected eligibility. A valid independent right remains available for its own authorized use. It does not repair a derivation whose required dependency is invalid.
- Require a consistent decision order between consequential authorization and revocation. A revocation effective before the decision point blocks the affected action. An action authorized first does not permit subsequent use after the revocation takes effect. Any retry must reassess current authorization and completeness. Database-level evidence addresses that ordering only at the tested boundary.

### H039-06 — Restoration and rights reconciliation

Applies to ARM-001 §8 and P1 DS-07/11.

- Keep restored data and derived outputs quarantined and unavailable for release until trusted, independently verifiable evidence establishes complete coverage of the affected state from the snapshot boundary through the current authorization decision. An apparently valid record, a successful import or a historically valid grant is insufficient. Verify both completeness and freshness, including whether changes before release make the evidence stale. Unproven completeness or freshness keeps affected data and outputs quarantined and unavailable for release.
- Reconcile revoked or changed grants, withdrawn issuer authority, organizational and representation relationships, current audience and validity including expiration, and required dependencies of derived outputs. An active-looking grant cannot restore access when its governing authority has been withdrawn. Preserve independently valid rights when their evidence is complete and current and exercise the resulting policy under actual nonprivileged test roles.
- Treat the resulting evidence as database-level restoration evidence. Production recovery and end-to-end authorization require evidence at their own boundaries.

### H039-07 — Resource lifecycle integrity

Applies to ARM-001 §§3 and 5 and P1 DS-02–04/09.

- Issue a new artwork version under the same stable identity and switch the current reference only to a valid version of that artwork. Prior grants remain scoped to their original versions. Activation or supersession of a version confers no inherited authorization on the new version.
- Preserve each independently authored contribution and its attributable versions. Withdrawal, deactivation or authority loss stops the affected use while preserving attribution, claim-level provenance and typed historical references within approved handling. A superseded or deactivated source version cannot support a current derivation when its applicable eligibility is lost. Independently eligible contributions and sources retain their own authorized uses.
- A grant, publication or derived output may be used only while its governing current-state conditions hold. Changes to required authority, version, audience, validity or evidence withdraw eligibility for affected publication or derivation use. Historical references retain their typed targets. Missing or unverifiable current-state authority fails closed.

This amendment leaves physical schema, authority representation, dependency evidence capture, concurrency and locking, triggers, RLS and restoration reconciliation mechanisms open. Production retention, deletion and additional professional workflows remain outside the bounded prototype.

## H040 acceptance status

The founder accepted amended ARM-001 on 3 December 2026 as the logical relational design reference. Physical schema selection and implementation retain separate approval gates. [P1-FA-001](GOVERNANCE_REGISTER.md#p1-fa-001--final-documentary-acceptance) records the decision and its boundaries.
