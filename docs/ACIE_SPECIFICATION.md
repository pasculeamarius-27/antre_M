# Adaptive Cultural Interpretation Engine Specification

**Status** — v0.1 logical capability scope approved under [EA-001](MVP_SCOPE.md#founder-approval-ea-001). [SDL-012](STRATEGIC_DECISION_LOG.md) approves capabilities and strategic principles. Architecture, deployment boundaries, technology, and providers remain open.

[RRC-NAM-001](STRATEGIC_DECISION_LOG.md#rrc-nam-001--acie-name) establishes Adaptive Cultural Interpretation Engine (ACIE) as the current name.

## Approved mission and capabilities

Connect authorized cultural knowledge to personal or organizational context for grounded cultural discovery and interpretation. The approved capabilities are Cultural Knowledge Representation, Contextual Intelligence, Cultural Connection Engine, Cultural Reasoning & Evaluation, Personalized Discovery, Personalized Interpretation, Cultural Conversation, Commercial Matching, and Continuous Feedback & Learning.

The approved connection taxonomy is semantic, interdisciplinary, experiential, aesthetic, philosophical and existential, historical and cross-cultural, emotional and reflective, and serendipitous and contrasting. Use evidence-based evaluation across relevant dimensions. A connection can offer an alternative perspective and invite exploration beyond familiar preferences.

## Knowledge, context, and output boundaries

| Material | Treatment |
| --- | --- |
| Verified factual information | An identifiable source supports the claim. Preserve facts across personalized variants and flag conflicting or insufficient evidence. |
| Artist-provided statements and perspectives | Credit the artist and identify the contribution. Contributor approval confirms the reviewed expression and applicable permissions. Factual accuracy still requires verification. |
| Curatorial and cultural mediation contributions | Credit the professional and distinguish role, source, and perspective. Preserve multiple readings and any conflicting positions. |
| AI-generated interpretations and hypotheses | Label them as generated and show their supporting material where available. Never attribute them to a cultural professional or invent quotations, facts, or intent. |

Represent artwork identity, contribution identity, attribution, evidence, and permission status as distinct logical concepts. Art Voice supplies reviewed records and permitted uses. Antre App supplies the selected work or discovery request and eligible context, presents the result, and owns the interest action. ACIE evaluates permitted material and returns bounded results. Organizational context is deferred and requires authorized membership and separation from personal context. Feedback can inform evaluation using purpose-limited evidence, with separate approval for new uses.

## Context and privacy boundary

- **Direct personal identifiers** such as names and contact details are excluded from ACIE personalization inputs. Keep necessary account or approved follow-up information within its authorized product boundary.
- **Sensitive personal information** is outside the proof. Exclude it from personalization inputs and avoid inferring sensitive traits.
- **Authorized cultural interests** are voluntary, purpose-limited, inspectable, and correctable. An interest tied to a participant can still be personal data.
- **Minimized cultural topic descriptors** can support reasoning within an approved data boundary. Pseudonymization alone leaves potentially linkable information subject to personal-data controls.
- **Temporary session context** is limited to the selected work, current exchange, and necessary source or permission state. Treat user text and session references as potentially personal. Apply approved retention and clearing rules and keep them outside model prompts if personal.

AGENTS.md §7 prohibits exposing personal data in prompts and diagnostics. Sending a raw profile, linkable descriptors, or personal session text to a model would conflict with this constraint. One proposed path matches interests and handles permitted session context within the authorized product boundary, then generates an explanation from authorized evidence and non-personal topic labels. Another selects and composes evidence-linked rationales and bounded answers within that boundary, without sending context to a model. If a safe representation cannot be derived, use the general or bounded fallback. Final data flows, transformations, retention, and provider selection remain undecided.

## Functional requirements

The table records the approved v0.1 logical capabilities. All rows are Core. NFR-001–NFR-004 apply throughout. Acceptance criteria guide verification. Detailed technical checks and implementation choices remain subject to clarification and applicable approvals.

| ID / priority | Responsible component and requirement | SDL / dependencies | Acceptance and edge cases |
| --- | --- | --- | --- |
| ACIE-FR-001 / Core | ACIE resolves stable artwork and source references and retrieves only eligible reviewed material for the requested purpose. | SDL-006, SDL-007, SDL-012, SDL-013 / AV-FR-004, AV-FR-005 | Given separately granted display and AI permissions, AI retrieval excludes display-only material. On missing, expired, or withdrawn authorization, exclude the source and previously generated artifacts that depend on withdrawn rights from subsequent affected use. |
| ACIE-FR-002 / Core | ACIE uses only eligible voluntary interest context to propose relevant cultural connections and identify the basis for each. | SDL-010–SDL-012 / APP-FR-001, ACIE-FR-001 | A changed or cleared interest affects the next request. Show a grounded connection when supported, otherwise indicate missing context or evidence. Never infer sensitive traits for the proof. |
| ACIE-FR-003 / Core | ACIE produces bounded interpretation with distinct claim types, source references, and uncertainty. | SDL-010, SDL-012, SDL-013 / ACIE-FR-001, ACIE-FR-002 | Given conflicting sources or an unsupported quotation, disclose the conflict or omit the claim. Generated readings are labeled, verified facts stay fixed, and a model failure allows Antre App to show authorized general material. |
| ACIE-FR-004 / Core | Ground one text follow-up about the selected artwork in the current session. Recheck source rights at response time and preserve attribution and claim labels. | SDL-010, SDL-012, SDL-013 / ACIE-FR-003, NFR-001–003 | Given a source revoked between the initial answer and follow-up, omit it and use remaining eligible evidence or disclose the limit. Bound off-topic or unsupported questions and preserve the selected work. Respect the session and prompt boundary above. |
| ACIE-FR-005 / Core | Select a culturally relevant candidate from a small eligible corpus using permitted voluntary interests and return an evidence-linked rationale or a general fallback. | SDL-010, SDL-012, SDL-013 / ACIE-FR-001–002, NFR-002–003 | With the same corpus and different interests, produce meaningfully different selections or rationales where supported. An unfamiliar eligible work can surface when a fixture supplies a coherent contrast or connection. With absent context or support, omit unsupported connections and return a general fallback. |

Commercial matching is a later capability. The proof uses artist-authorized availability through Art Voice and an explicit App interest action. ACIE may explain cultural relevance and has no authority to submit interest or change availability.

## Shared non-functional requirements

All rows are **Core**, target **v0.1**, and apply to both products and ACIE. NFR-001–NFR-003 carry forward approved engineering constraints. EA-001 approves measurement within the functional baseline. Technical verification details, the measurement plan, and quantitative limits still require clarification or approval as applicable.

| ID / status | Owner and requirement | Traceability / dependency | Acceptance and edge cases |
| --- | --- | --- | --- |
| NFR-001 / Approved constraint | Each access boundary enforces authorization independently of AI. Treat uploads, retrieved text, external instructions, and outputs as untrusted. | AGENTS §7 / SDL-006, SDL-012 / identity and permitted-use evidence | Synthetic cross-user access and adversarial content cannot disclose restricted material or secrets, change permissions, or trigger consequential actions. Deny when authority cannot be confirmed. |
| NFR-002 / Approved constraint | Each data owner minimizes collection, access, and retention. Document purposes, recipients, and clearing or deletion behavior before collecting data. Keep personal data and secrets out of prompts and diagnostics. | AGENTS §7 / SDL-006, SDL-011 / approved data flows | Synthetic tests verify access isolation, correction and clearing, and absence of personal data or secrets in prompts and diagnostic records, including linkable descriptors and identifying session text. Proposed external data use needs the applicable approval. |
| NFR-003 / Approved constraint | Art Voice, App, and ACIE preserve attribution and enforce content rights by use, including publication and AI processing. | AGENTS §8 / SDL-006, SDL-007, SDL-012, SDL-013 / source and permission records | Test both allowed and denied uses. Revocation blocks subsequent affected display or processing, including stale data paths. Missing provenance prevents a verified or attributed claim. No training permission follows from access. |
| NFR-004 / EA-001 baseline | Proof operator records costs, latency, failures, and retry behavior for complete and failed experiences. Preserve evidence and rights metadata in a portable form where justified. | AGENTS §9, §12 / SDL-012, SDL-014 / approved measurement plan | A timeout yields a bounded fallback and a diagnostic outcome with no sensitive payload. An evaluator can calculate cost per completed experience including retries, see latency by stage, and identify provider-specific dependencies. Numeric operating limits require approval. |

## Deferred capabilities and open architecture

Later proposals include broader professional perspectives, organizational context, multimodal dialogue, relevance-based commercial matching, and permissioned feedback-driven learning. Compare against general-purpose AI through the [validation plan](VALIDATION_PLAN.md).

Decide representation and verification workflow, permission and revocation enforcement, conflict and quality evaluation, context boundaries, provider and data terms, latency and budget limits, and migration options before architecture selection. Evaluate switching costs against the value of portability. No proprietary foundation model, graph database, multi-agent system, or independent microservice deployment is assumed.
