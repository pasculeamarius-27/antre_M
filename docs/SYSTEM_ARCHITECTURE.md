# Antre v0.1 System Architecture

**Status** — Proposed implementation specification for founder review. [SAA-001–008 and TSA-001](ARCHITECTURE_DECISIONS.md) govern architecture. [EA-001](MVP_SCOPE.md#founder-approval-ea-001), the [Art Voice PRD](ANTRE_ART_VOICE_PRD.md), [App PRD](ANTRE_APP_PRD.md), and [ACIE specification](ACIE_SPECIFICATION.md) govern functionality. [AGENTS.md](../AGENTS.md) remains mandatory. All diagrams are logical. Storage technology beyond PostgreSQL, exact interfaces, schemas, versions, deployment, and integration choices remain open as applicable.

**Scope** — An invited independent artist contributes authorized knowledge. An invited B2C participant can browse, receive a grounded suggestion, interpret a work, ask one text follow-up, and express or withdraw acquisition or rental interest. A designated artist or Antre operator receives the authorized minimal signal. Preserve the EA-001 vertical slice and 22 Core requirements. Saving remains optional. No partner API, automated payments, orders, reservations, or full professional organization workflows are required.

## System boundaries

```mermaid
flowchart LR
    Artist["Invited independent artist"] --> Voice["Antre Art Voice web"]
    Operator["Designated Antre operator"] --> Voice
    Participant["Invited B2C participant"] --> Mobile["Antre App iOS and Android"]
    Voice --> Backend["Shared JSON API and modular backend"]
    Mobile --> Backend
    Backend --> DB[("PostgreSQL")]
    Backend --> Media[("Private media storage")]
    Backend -. Eligible model requests only .-> AI["Conditional external AI endpoint"]
```

```mermaid
flowchart TD
    Client["App and Art Voice clients"] --> API["Shared HTTP adapter"]
    API --> Use["Application use cases"]
    Use --> ID["Identity and relationships"]
    Use --> Know["Artwork, knowledge, and media"]
    Use --> Commerce["Commercial interest"]
    Use --> Intelligence["ACIE"]
    Use --> Policy["Authorization"]
    Use --> Measure["Operational measurements"]
    Intelligence --> Eligible["Privacy and Context Gateway"]
    Eligible --> Policy
    Eligible -. Eligible payload only .-> Provider["Simulated or separately approved provider adapter"]
    ID --> PG[("PostgreSQL")]
    Know --> PG
    Know --> Media[("Private media")]
    Commerce --> PG
    Policy --> PG
    Eligible --> Context[("Restricted context and eligible evidence reads")]
```

Clients receive only authorized product views. Persistence and private media are behind server-controlled access. The alternative of narrowly scoped delegated downloads requires expiry and revocation tests. A Next.js Route Handler may host the adapter if TVG-11 passes. Application and domain rules use in-process contracts. No internal HTTP, broker, distributed workflow, or independently deployed ACIE service is proposed.

## Module responsibilities

The names below denote logical modules. A package or separate datastore is optional unless justified. Contract names describe responsibilities. The application use case is the sole coordinator for state changes and sets the transaction boundary where decisions must be atomic.

| Module | Responsibility and owned information | Public internal contract | Allowed dependencies and exclusions | EA-001 trace |
| --- | --- | --- | --- | --- |
| App and Art Voice | Own presentation state and authorized product views. App handles discovery and interest. Art Voice handles contribution and authorized receipt. | Versioned application API. | Shared client-safe contracts and API only. No provider, database, private signing key, or privileged media access. | AV-FR-001–007, APP-FR-001–005, APP-FR-007 |
| HTTP adapter and application use cases | Parse and authenticate requests, orchestrate authorized commands and queries, own request and transaction lifecycle and mutation receipts. | Execute a versioned use case with authenticated actor and explicit purpose. | May call the modules below. Excludes product presentation and provider-specific business rules. Domain modules do not call the adapter or orchestrator back. | All Core |
| Identity and relationships | Own stable account identity, independent artist profile, invitation eligibility, role and relationship records. | Resolve authenticated actor, profile, and scoped relationships. | Trusted identity integration and own persistence. No model or client claims as authority for privileges. | AV-FR-001, APP-FR-001, NFR-001–002 |
| Artwork, knowledge, and media | Own work identity, source versions, contribution drafts and review, publication state and media references. | Register and revise a work, review versions, read eligible evidence, resolve private media access. | Own stores and an authorization decision supplied through the application or checked through the gateway for retrieval. No direct model, interest, or client dependency. | AV-FR-002–005, APP-FR-002, ACIE-FR-001, NFR-003 |
| Authorization | Own scoped grant records and evaluate role, relationship, resource, action, and purpose. | Evaluate or deny access from trusted current state. Record authorized grant changes with provenance. | Read trusted identity and ownership facts through read-only persistence projections, then evaluate its own grants. No calls into ACIE, client, or write modules. | AV-FR-004–007, ACIE-FR-001, NFR-001–003 |
| Privacy and Context Gateway | Own voluntary context and its permitted projections, session boundary, and model eligibility policy. | Inspect, correct, or clear context. Resolve eligible evidence and context, execute eligible model requests, and check output before release. | Authorization, restricted context store, read-only knowledge projection, and a narrow provider adapter. No dependency on ACIE or clients. No provider receives application identifiers or credentials. | AV-FR-003, APP-FR-001, APP-FR-003–004, APP-FR-007, ACIE-FR-001–005, NFR-002–003 |
| ACIE | Coordinate interview assistance, discovery, interpretation and one follow-up. Own candidate evaluation and derived output lineage. | Draft knowledge, suggest a work, interpret, answer a bounded follow-up, or return a typed fallback. | Gateway, internal deterministic evaluation, and own output persistence where approved. No direct provider calls, raw identity/contact lookup, grants or commercial writes. | AV-FR-003, APP-FR-003–004, APP-FR-007, ACIE-FR-001–005 |
| Commercial interest | Own availability per work and option, interest lifecycle, and minimal authorized signal presentation. | Set availability, record or withdraw interest, read authorized signals. | Own persistence and current authorization decisions. No dependency on ACIE, payments, contact disclosure by default, or model-driven mutation. | AV-FR-006–007, APP-FR-002, APP-FR-005 |
| Operational measurements | Record outcomes, latency, usage, retries and failure categories without prohibited payloads. | Emit allowlisted measurements, retrieve restricted aggregates. | Independent diagnostic sink. No access to raw profiles, content, prompts, questions, secrets, or underlying commercial contact data. | NFR-004 |

Read-only projections share committed facts without calling write modules back. For revocation and release checks, projections read current authoritative state. The API should prevent impure client imports, and tests should verify that the module dependency graph and client bundle remain acyclic and isolated.

## Conceptual relational model

The entities are proposed business concepts. Several can share a physical representation once selected. IDs are stable and opaque. Reviewed versions are immutable. Reference integrity, authorized transitions and atomic mutation rules apply independently of any selected storage adapter.

| Entity or group | Relationships and integrity | Lifecycle, ownership, or attribution |
| --- | --- | --- |
| Account, Profile, Relationship | One account can have multiple scoped roles and relationships, and zero or one independent artist profile for the proof. A role or relationship cannot be inferred from authorship. | Invited → active → revoked or closed. Relationship changes do not transfer rights. Stable attribution remains separate from mutable display profile, subject to approved rights and deletion rules. |
| Artwork and Artwork Version | One stable work has one or more revisions. Registration retries reuse the same work for the same authorized request. Possible duplicates need review before merging. | Draft → eligible for publication → published → withdrawn, with version-level review. Registration custody, original authorship, and commercial representation are separate facts. |
| Private Media | A work version may reference authorized image objects. Each reference has a source and resource-specific use checks. | Staged → eligible → restricted or removed. Store private content and avoid public identifiers or embedded metadata in model-bound inputs. |
| Contribution and Contribution Version | A work may have many independently attributed contributions. Each belongs to an attributable contributor with rights, one or more versions, source references, and a claim type. | Draft → reviewed → approved for a specific use or withheld. Changes create a new version eligible for fresh review. Artist approval and factual verification are separate. |
| Rights Grant and Publication | A work or version may have many scoped grants. Store subject, asserted authority, evidence, audience, allowed purpose, target version, and validity. Publication references selected reviewed versions and applicable grants. | Rights may be granted, limited, expired, or revoked. Separate display, AI processing, and commercial grants. Recheck all applicable authorities. A publication may be withdrawn without removing authorship history. |
| Cultural Context | Zero or one active minimal preference set per participating account, with a restricted association. Context can be skipped, corrected, or cleared. Temporary session state can be ephemeral. | Isolated from profile and contact details. Derivations affected by correction or clearing cannot be reused for later personalization. |
| Derived Output and Evidence Link | A released output can depend on multiple exact work, source, permission, and context versions. Keep lineage separate from identity exposure. Persistence is conditional on retention approval. | Candidate → validated → eligible or invalidated. Historical evidence is restricted. An unsupported or untraceable output cannot be released as verified. |
| Availability and Interest Signal | One current availability per work and option for the proof. Interest references the actor, eligible work and option, and authorized recipient scope internally. At most one active signal per actor, work, and option. Retry keys are scoped to actor and operation. | Available, unavailable, or unknown. Signal is confirmed or withdrawn. Historical state is restricted. No qualified inquiry, order, or transaction record is required in v0.1. |

```mermaid
erDiagram
    ACCOUNT ||--o| ARTIST_PROFILE : has
    ACCOUNT ||--o{ RELATIONSHIP : holds
    ACCOUNT ||--o| CULTURAL_CONTEXT : controls
    ACCOUNT ||--o{ ARTWORK : registers
    ACCOUNT ||--o{ CONTRIBUTION : attributes
    ARTWORK ||--|{ WORK_VERSION : has
    ARTWORK ||--o{ CONTRIBUTION : receives
    CONTRIBUTION ||--|{ SOURCE_VERSION : has
    WORK_VERSION ||--o{ MEDIA_REFERENCE : references
    ARTWORK ||--o{ RIGHTS_GRANT : scopes
    WORK_VERSION ||--o{ PUBLICATION : anchors
    PUBLICATION ||--o{ PUBLISHED_SOURCE : includes
    SOURCE_VERSION ||--o{ PUBLISHED_SOURCE : references
    ARTWORK ||--o{ DERIVED_OUTPUT : grounds
    DERIVED_OUTPUT ||--|{ EVIDENCE_LINK : uses
    SOURCE_VERSION ||--o{ EVIDENCE_LINK : supports
    ARTWORK ||--o{ AVAILABILITY : offers
    AVAILABILITY ||--o{ INTEREST_SIGNAL : receives
    ACCOUNT ||--o{ INTEREST_SIGNAL : expresses
```

The figure shows key cardinalities. Evidence may also refer to the exact work version and grant state. Grants can target specific resources and versions. Typed references, relationship transitions and version tokens are proposals to validate. No final schema or indexing commitment is made.

The [ARM-001 logical review candidate](engineering/RELATIONAL_DATA_MODEL.md) elaborates this model for SQL-first validation under the existing SAA decisions. SPIKE-002 exercises independently attributed artist, curator and cultural mediator contributions through synthetic fixtures only. EA-001 remains the functional scope. The candidate defines no approved physical schema.

## Authorization and revocation

All decisions require a valid session, controlled audience eligibility, trusted relationships where applicable, the resource, the action, the specific purpose, and current rights. Default denial applies to unknown states and purposes. The model cannot authorize actions.

| Actor | Resource and action | Purpose and allow condition | Denial example |
| --- | --- | --- | --- |
| Independent artist | Create or edit work, media, contribution, and draft | Work custody or verified delegated authority for the permitted operation. | An artist role alone cannot modify another work or claim authorship. |
| Authorized rights holder or delegate | Grant or withdraw permission, publish reviewed version | Verified authority and separately scoped display, AI, or commercial use. Approved publication audience and version are current. | Display-only rights deny model processing. Media rights may block an otherwise eligible contribution. |
| Invited B2C participant | Read works and media, manage own context | Display for the invited audience. Context is only visible or mutable by its subject under the defined use case. | Another user's context or stale media reference is denied. |
| Invited B2C participant via ACIE | Discover, interpret, and ask about selected work | Current audience, purpose, source permissions, privacy eligibility and valid bounded session. | Revoked source, unsafe payload, or second supported follow-up outside the boundary is denied or receives a bounded response. |
| Invited B2C participant | Express or withdraw own interest | Current commercial eligibility for creation, explicit confirmation, purpose and recipient disclosure. Withdrawal remains available for an existing owned signal even after availability changes. | Stale terms or another person's signal denies mutation. |
| Authorized artist or designated operator | Read minimal scoped interest | Verified relationship or scoped operator assignment and commercial purpose. | No contact details in default signal. Elevated role alone does not permit unrestricted browsing or follow-up. |

Recheck rights at media access, source retrieval, model dispatch, output release and interest commit. For internal authoritative writes, use atomic current-state predicates or locking and test concurrent grant changes, revisions and retries. For external calls, a revocation can race after dispatch. Cancel where feasible, recheck all dependencies before release, and suppress the result if anything changed. Revocation of display hides affected material and media. AI revocation blocks subsequent affected processing and release of dependent outputs. Commercial revocation disables new interest and triggers review of existing signal access while preserving authorized withdrawal and the minimum applicable history. Do not rely on asynchronous invalidation alone for authorization.

Keep derivatives bound to source and permission versions. Test expiration, signed link reuse and invalidation windows. A delegated media path that permits subsequent access beyond the approved revocation boundary fails the gate. Prefer a fresh authorization check for protected media and avoid persistent shared caches for restricted content. Prior downloads and external disclosure cannot be recalled by an application recheck. Keep release semantics and invalidation limits explicit. Supabase adoption remains conditional on TVG-05–08.

## Minimal API contracts

Operation names are descriptive. Paths, validators, authentication transport, version mechanics and schema remain proposed design work. Use REST-oriented JSON, a versioned request and response contract, runtime validation at ingress and on provider output, and server-side authorization. Media bytes can use a separate private transfer path authorized by a JSON operation.

| Operation group | Request → response | Auth, validation, and mutation behavior | Trace |
| --- | --- | --- | --- |
| Session, artist profile, and own interests | Credentials through the approved identity flow, profile fields or voluntary topic selection → authenticated product view or updated profile/context. | Validate invited actor and fields, prevent role escalation, keep context optional, support inspect/correct/clear. Use revision checks on competing updates. | AV-FR-001, APP-FR-001 |
| Register or revise work and media | Metadata, upload reference, provenance, retry key → stable work and revision reference or upload state. | Verify artist authority, file and input eligibility, final media ownership and upload state. Retried create returns the same result or reports key mismatch. | AV-FR-002 |
| Draft and review contribution | Work and source version, eligible interview inputs or review action → attributed draft or reviewed version with state. | Validate authority and current version. Separate draft review from use grants. On ineligible input or provider failure, preserve authorized draft work and report fallback. | AV-FR-003–004 |
| Grant, revoke, publish, and browse | Resource version, purpose, grant evidence or selected eligible work → scoped permission result, publication state or authorized work view. | Revalidate independent grant authority, version and audience. Idempotent repeated grant/revocation commands and atomic publication. Show eligible metadata or safe empty state. | AV-FR-004–005, APP-FR-002, ACIE-FR-001 |
| Discover, interpret, follow up | Optional context selection or selected work and one bounded question → eligible recommendation or labeled interpretation with source references, uncertainty or fallback. | Recheck session and rights before retrieval and release. Enforce one accepted follow-up in the bounded session with retry deduplication. Never return raw model output. | APP-FR-003–004, APP-FR-007, ACIE-FR-001–005 |
| Availability and interest | Work, option, requested action and confirmation version → availability, confirmation/withdrawal state or scoped recipient records. | Verify rights, availability, confirmation terms and recipient across retries. Enforce one active signal per actor/work/option. Resubmit a changed decision using a new confirmation. Keep contact and follow-up authorization separate. | AV-FR-006–007, APP-FR-005 |

Use a stable error envelope with a machine-readable category and safe client message. Cover invalid input, unauthenticated, denied or concealed resource, unavailable, conflict/stale version, and retryable failure. Keep internal error details out of responses. Capture allowed usage and timing outside the business payload under NFR-004. For idempotent writes, scope keys to actor and operation, bind them to request meaning, and recheck current rights before replaying a response. Changes should be additive within compatible versions. Preserve older client behavior or require a deliberate version transition. Bounded fallback is an explicit result, with evidence and consent where applicable.

## Critical sequences

### Artwork registration and contribution review

```mermaid
sequenceDiagram
    actor Artist
    participant App as Art Voice and API
    participant Store as Artwork and Knowledge
    participant ACIE
    Artist->>App: Register work and authorized media
    alt Authorized and valid
        App->>Store: Save version and source references
        Artist->>App: Submit interview material
        App->>ACIE: Request eligible assistance through gateway
        ACIE-->>App: Attributed draft or safe fallback
        Artist->>App: Edit and review chosen version
        App->>Store: Record reviewed version
    else Denied or upload invalid
        App-->>Artist: Report safe denial or retry state
    end
```

### Publication and AI permission grants

```mermaid
sequenceDiagram
    actor Artist
    participant API
    participant Policy as Authorization
    participant Knowledge
    Artist->>API: Grant or withdraw permission for one use
    API->>Policy: Check grant authority, purpose and exact version
    alt Scoped authority established
        API->>Policy: Record this grant state only
        API-->>Artist: Return effective per-use status
    else Missing or conflicting authority
        API-->>Artist: Deny grant change
    end
    Artist->>API: Request publication of reviewed version
    API->>Policy: Recheck display rights and invited audience
    alt Current display rights
        API->>Knowledge: Publish eligible reviewed material
        Note over Policy,Knowledge: AI retrieval requires an independent grant
    else Display rights missing
        API-->>Artist: Deny publication
    end
```

### Active personalized discovery

```mermaid
sequenceDiagram
    actor Visitor
    participant API
    participant ACIE
    participant Gateway
    Visitor->>API: Request a suggestion
    API->>ACIE: Authorized discovery use case
    ACIE->>Gateway: Resolve eligible context and sources
    alt Supported eligible connection
        ACIE->>ACIE: Generate candidates and select grounded rationale
        ACIE-->>API: Selected work and source references
        API-->>Visitor: Rechecked suggestion with explanation
    else Context absent or evidence insufficient
        API-->>Visitor: General suggestion or direct browsing
    end
```

### Interpretation and one bounded follow-up

```mermaid
sequenceDiagram
    actor Visitor
    participant API
    participant ACIE
    participant Gateway
    Visitor->>API: Interpret selected work
    API->>ACIE: Request grounded interpretation
    ACIE->>Gateway: Check eligibility and output boundaries
    API-->>Visitor: Rechecked labeled interpretation or fallback
    Visitor->>API: Ask one text follow-up
    API->>ACIE: Validate current session and selected work
    ACIE->>Gateway: Recheck sources and eligible question representation
    alt Current rights and sufficient support
        API-->>Visitor: Grounded bounded response
    else Revoked, unsafe, unsupported, or timed out
        API-->>Visitor: Omit affected source and return safe fallback
    end
```

### Rights revocation

```mermaid
sequenceDiagram
    actor Holder as Rights holder
    participant API
    participant Policy as Grant store
    participant Outputs as Media and output paths
    Holder->>API: Revoke scoped grant
    alt Holder authorized
        API->>Policy: Atomically revoke and advance revision
        API->>Outputs: Mark dependent outputs stale
        Outputs->>Policy: Recheck on read, dispatch, or release
        Outputs-->>API: Block affected use or rebuild from eligible inputs
    else Holder unauthorized
        API-->>Holder: Deny change
    end
```

### Interest expression, withdrawal, and receipt

```mermaid
sequenceDiagram
    actor Visitor
    participant API
    participant Interest
    actor Recipient as Authorized recipient
    Visitor->>API: Review disclosed purpose, option and recipient
    Visitor->>API: Confirm interest
    alt Current rights and available option
        API->>Interest: Record minimal idempotent signal
        Recipient->>API: View scoped signals
        API-->>Recipient: Authorized minimal signal
        Visitor->>API: Withdraw own signal
        API->>Interest: Mark withdrawn
        Recipient->>API: Recheck signal
        API-->>Recipient: Show withdrawn state if still authorized
    else Stale terms or denied
        API-->>Visitor: No signal recorded
    end
```

## ACIE pipeline

**Proposed** — Use a small authorized corpus with reviewed evidence, link rationales, and stable attribution. Distinguish the origin of a connection from its evidence and release status.

| Conceptual source | How it contributes |
| --- | --- |
| Curated Cultural Connections | An authorized cultural professional documents the relationship and its supporting evidence. Preserve the contributor's attribution and distinguish their interpretation from verified facts. |
| Algorithmically Discovered Connections | ACIE derives candidates from structured evidence and conceptual relationships using a deterministic or, if later justified, semantic mechanism. Individual work-to-concept evidence can support a cross-domain link without an enumerated relationship between the two works or concepts. |
| AI-generated Candidate Connections | A model can propose a novel relationship through separately authorized processing of eligible material. The proposal is an AI interpretation. It requires evidence, cultural coherence, attribution and rights checks before release. |

v0.1 does not require full implementation of all three mechanisms. Start with a small evidence base and test whether a transparent discovery mechanism can extend it beyond curated pairs. Add semantic or model-generated candidates only when evidence and applicable approvals justify them. Mechanisms, scoring weights, tie-breaks and thresholds remain experimental.

1. Gate actor, purpose, rights, and privacy. Resolve the eligible corpus and voluntary topic cues inside the authorized application boundary.
2. Retrieve reviewed source and work versions. Generate candidates from evidence-bearing concepts or processes such as shared technique, analogous structure, historical context, or meaningful contrast. For example, separately documented evidence about distinguishable layers in printmaking and independent lines in musical counterpoint could support a proposed analogy about parts retaining their identity within a whole. This could be discovered without a prewritten printmaking-to-counterpoint link. Show the supporting evidence on each side and state the relationship as interpretation. A direct keyword overlap does not establish a connection.
3. Discard any candidate failing rights, privacy, integrity, or attribution. Evaluate remaining links for relevance, cultural grounding, coherence, depth, serendipity, and clarity. Inspect an unfamiliar eligible work when evidence supports the connection.
4. Compose an explanation from eligible evidence or use controlled generation after the gateway and provider approvals. Identify claim type at the claim level: verified fact, contributor statement, professional interpretation, or AI interpretation. Keep attribution and identity joins inside the approved boundary. Check source binding, uncertainty, output safety, and current rights. Fall back to an authorized general explanation, bounded response, or no suggestion when support is insufficient.
5. Collect only approved quality and operational evidence. Keep four judgments separate. **Technical integration** covers routing, authorization, attribution handling, and fallback. **Cultural connection quality** covers whether the specific relationship is evidence-grounded, culturally coherent, and useful. **Comparison with simple recommendation** is a proposed contrast with a transparent tag or topic baseline. **Comparison with general-purpose AI** is a separate proposed procedure under V-05. Match the task and eligible evidence where feasible, and record differences in access. A simulated response can verify integration behavior. It cannot establish real-model quality or comparative performance.

The full SDL-012 ambition includes semantic, interdisciplinary, experiential, aesthetic, philosophical and existential, historical and cross-cultural, emotional and reflective, and serendipitous and contrasting connections. Start with a few evidence-supported types, such as semantic, aesthetic, interdisciplinary and serendipitous. Keep the others as extension paths. No vector or graph service is required for the proposed initial approach. See the [privacy specification](PRIVACY_AI_ARCHITECTURE.md) for feasibility blockers and the [implementation plan](IMPLEMENTATION_PLAN.md#spike-003--cultural-intelligence-and-privacy) for the proposed test.
