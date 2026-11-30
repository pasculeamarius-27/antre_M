# Antre MVP Scope and Functional Roadmap

**Status** — The founder approved the v0.1 functional baseline and validation framework in EA-001 under Engineering Handoff 006. [SDL-013 and SDL-014](STRATEGIC_DECISION_LOG.md) govern the initial slice, version sequence, and progressive development principles. Future allocations, implementation details, and validation thresholds remain open.

## Founder approval EA-001

**Approval reference** — Antre Engineering Handoff 006. The approved baseline contains **22 Core requirements and one optional Enhancement**.

| Item | Founder-approved decision |
| --- | --- |
| A. Controlled Proof Audience | Begin testing with invited independent visual artists and B2C participants in a controlled environment. |
| B. Authorized Cultural Corpus | Use artworks and cultural knowledge with documented applicable permissions. |
| C. Minimal Cultural Context | Use voluntarily supplied cultural interests, minimize personal data, and exclude unnecessary sensitive information. |
| D. Active Personalized Discovery | Provide at least one personalized artwork suggestion with a grounded cultural rationale. |
| E. Minimal Cultural Dialogue | Provide grounded personalized interpretation and one bounded text-based follow-up about the selected artwork. |
| F. Authorized Commercial Feedback | Make genuine commercial interest signals available to an authorized artist or designated Antre operator. |
| G. Manual Commercial Follow-up | Permit manual follow-up when explicitly requested and appropriately authorized by the user, subject to approved operating and data-handling rules. Contact information may only be collected or disclosed after the applicable rules are approved and the user appropriately authorizes the handling. |
| H. Deferred Artwork Saving | Artwork saving remains optional in v0.1 under APP-FR-006. |
| I. Comparative AI and Commercial Validation | Approve the [framework of 13 validation experiments](VALIDATION_PLAN.md). Approve protocols, materials, sample sizes, and quantitative thresholds before execution where applicable. The experiments remain unrun. |
| J. Privacy-by-Design Architecture | Resolve cultural context processing and AI data boundaries during architecture selection. Apply all approved [engineering constraints](../AGENTS.md). |

EA-001 approves functional scope and the validation framework. Business hypotheses remain unvalidated. Technical acceptance details, architecture, providers, data flows, operating rules, and future roadmap allocations require further decisions or approval as applicable.

## Approved first functional vertical slice

**Artist Contribution → Cultural Knowledge → ACIE → Personalized Interpretation → Commercial Interest.**

## Approved v0.1 proof of mechanism

| Stage | Core requirement references | Evidence of completion |
| --- | --- | --- |
| Contribute and authorize | AV-FR-001–006 | Independent artist registers an eligible artwork, develops and reviews interview-derived knowledge, sets publication and AI-use permissions separately, and indicates acquisition or rental availability. |
| Discover, interpret, and ask | APP-FR-001–004, APP-FR-007, ACIE-FR-001–005 | With voluntary cultural interests, receive a grounded artwork suggestion or browse directly. Request an interpretation and ask one text follow-up. Exercise unfamiliar discovery, insufficient context, and revoked-source cases. |
| Express and receive commercial interest | APP-FR-005, AV-FR-007 | The participant confirms a specific option after seeing the purpose and recipient. An authorized recipient sees the minimal signal and its withdrawal status. Follow-up, qualified inquiries, and transactions are distinct. |
| Protect and measure | NFR-001–004 | Negative paths cover denied or revoked content, missing evidence, participant isolation, and model failure. Record feasibility, attribution, cost, and latency evidence. |

**Optional v0.1 requirement** — APP-FR-006 adds saves. Extensive artist analytics, proactive notifications, and operational automation are outside the Core mechanism. A small corpus, a single suggestion, and a restricted recipient queue or authorized manual handoff are implementation options. One bounded text follow-up is Core.

**Excluded from v0.1** — Full gallery, artist-run space, curator and mediator workflows, B2B workflows, durable conversational memory, real-time voice, unrestricted dialogue, physical-to-digital continuity, advanced multimodal functionality, payments, checkout, reservations, binding orders, logistics, contributor payouts, advanced multi-agent infrastructure, custom foundation model training, and extensive enterprise functionality. Manual follow-up is permitted under EA-001 G when requested and appropriately authorized. Its operating and data-handling rules still require founder approval before use.

## Proposed implementation sequence and completion

1. Confirm participant boundaries, allowed data and content uses, and the interest action. Define synthetic and authorized test material and required checks.
2. Connect artist submission, review, permissions, and availability to an App artwork detail view. Demonstrate denial and revocation before AI usage.
3. Add voluntary context and permission-aware retrieval. Exercise active discovery, direct browsing, a grounded interpretation, and one text follow-up with fallbacks.
4. Connect explicit interest to an eligible work and an authorized recipient. Verify purpose disclosure, recipient access, withdrawal, and measurement. Run the complete flow with authorized participants after approval.

Art Voice supplies approved works, rights, availability, and recipient access to signals. ACIE supplies authorized grounding for discovery, interpretation, and the follow-up. Antre App controls context, presentation, and interest confirmation. This sequence defines integration order and leaves deployment and data interfaces open.

The completion approach is to exercise the Core requirements in one continuous scenario and pass the required negative cases. Detailed technical checks still require clarification. A technical pass establishes feasibility for the exercised conditions. Adoption, demand-side value, commercial intent, and AI differentiation require separate evidence. See [Validation Plan](VALIDATION_PLAN.md).

## Approved stages and proposed allocations

| Version | Approved stage | Proposed focus and expansion gate |
| --- | --- | --- |
| v0.1 | Proof of Mechanism | Demonstrate the full Core path above. Require attributable results, enforced permissions, and observable failure behavior before inviting a broader group. |
| v0.2 | Closed Alpha | Improve the artist-to-B2C flow where proof evidence shows friction. Consider saves and bounded pilots from the historical reference only after checking rights, user value, and operational capacity. Before MVP expansion, review repeat voluntary use, contribution effort, and operating cost. |
| v0.3 | Minimum Viable Product | Consider selected multiple-perspective contributions, cultural memory, and physical continuity. Expand only where evidence supports value and permissions and support processes are understood. |
| v1.0 | Commercial Product | Consider broader professional and B2B workflows and acquisition or rental operations. Require authorized commercial terms, rights and operating readiness, and credible demand evidence. |

## Historical Product Discovery planning reference

Handoff 005 preserves the earlier planning assumptions below for traceability. The version sequence and progressive development principles in SDL-014 remain approved. Both these historical allocations and the evidence-dependent allocations above require scope approval before implementation.

| Area | Historical planning assumption | Difference and rationale in the current proposal |
| --- | --- | --- |
| Artist-run spaces | Closed Alpha | A bounded alpha pilot is possible. Full workflows depend on collective authority and the artist proof. |
| Commercial galleries | Partial Closed Alpha, broader MVP | Expansion depends on demonstrated value, representation rights, and operating capacity. |
| Curators and cultural mediators | Closed Alpha | Consider permissioned alpha contributions before full workflows. Preserve independent identity and attribution. |
| Exhibition knowledge | Closed Alpha | Consider once artwork provenance and contribution permissions are proven. |
| Multi-perspective cultural contributions | Partial proof where feasible, broader Closed Alpha | Artist contribution is the Core proof. Additional authorized perspectives may inform evaluation where feasible. Broader workflows depend on rights and evidence. |
| Real-time voice conversation | Closed Alpha | One text follow-up is Core for v0.1. Voice has no proposed committed version and depends on dialogue value, privacy, cost, and latency. |
| QR artwork identification | Closed Alpha | Physical continuity is a candidate for later expansion. Earlier QR testing depends on reliable artwork references and a suitable physical setting. |
| Visual artwork recognition | Partial MVP | Keep as a historical MVP candidate. Evaluate whether recognition adds value beyond direct identification and has sufficient accuracy and rights. |
| B2B workflows | Partial MVP | Full workflows are deferred. A bounded pilot requires organizational access, context safeguards, and evidence of demand. |
| Assisted purchase and rental | Partial Closed Alpha, broader MVP | The proof captures and routes interest. Assisted transactions depend on demand evidence, verified rights, commercial terms, and operational readiness. |

Automated revenue sharing, extensive enterprise functionality, advanced multi-agent infrastructure, and custom foundation model training remain deferred without a promised version.

**Open decisions before architecture selection and execution** — Confirm proof recruitment procedures, corpus and permission evidence, minimum disclosure, authorized signal recipient, manual follow-up and contact-sharing rules, and context and session boundaries. Approve the evaluation baseline, detailed checks, and budget and latency thresholds as applicable. Later expansion requires founder approval informed by independent validation gates.
