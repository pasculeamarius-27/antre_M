# Antre App PRD

**Status** — v0.1 functional baseline approved under [EA-001](MVP_SCOPE.md#founder-approval-ea-001). See the [approved strategy](STRATEGIC_DECISION_LOG.md), [product vision](PRODUCT_VISION.md), and [shared NFRs](ACIE_SPECIFICATION.md).

## Mission, audiences, and jobs

Help people discover, interpret, and live with art. Personal cultural relevance and personalization without cultural confinement guide discovery and interpretation. Cultural engagement, stated interest, commercial intent, and completed transactions are distinct. Human development and wellbeing outcomes require empirical validation. (SDL-009–SDL-014)

- **B2C** — Cultural Explorers, Cultural Self-Development Seekers, Art Lifestyle Seekers, Emerging Art Collectors, and Established Art Collectors.
- **B2B** — Corporate Organizations, Hospitality & Experience-driven Businesses, Architects & Interior Designers, and Real Estate Developers & Property Operators.

| Actor | Job to be done | Journey |
| --- | --- | --- |
| B2C digital visitor | Find an artwork worth exploring, understand why it matters personally, and express purchase or rental interest where relevant. | Enter or skip context, receive an active suggestion or browse directly, explore a work, ask a follow-up, and optionally express interest. |
| B2C in-person visitor | Continue an encounter with an artwork after leaving and consider different perspectives. | Locate the same work in Antre App, continue a dialogue, and revisit what they choose to retain. |
| B2B participant | Explore art suitable for an organization's space, audience, and cultural goals. | Use authorized organizational context to explore and discuss suitable work and assess commercial fit. |

The digital B2C journey is the approved proof. Physical continuity and B2B remain approved strategic directions with implementation deferred from v0.1. Segments describe needs and may overlap.

## Cultural context and user control

**Personal context** covers intellectual interests, aesthetic sensibility, personal experiences, values and worldviews, cultural knowledge and literacy, cross-cultural interests, cultural development aspirations, experiential and emotional resonance, lifestyle and spatial context, and commercial context. **Organizational context** covers organizational identity and values, audience and employees, spatial and architectural context, cultural objectives, brand and experience, commercial and operational context, and cultural impact objectives. (SDL-011)

Use only minimal voluntary interests for the approved proof. Broader context development is progressive and user controlled, with provenance, inference transparency, contextual privacy, serendipity, and the ability to change preferences over time. Later cultural memory should support viewing, correcting, and deleting retained context and conversation material. Organizational context needs role-based access and explicit separation from personal context. Neither context permits manipulative commercial targeting.

## Functional requirements

The table records the approved v0.1 functional scope. Core capabilities are required for the proof. APP-FR-006 is an optional Enhancement. NFR-001–NFR-004 apply throughout. Acceptance criteria guide verification. Detailed technical checks and implementation choices remain subject to clarification and applicable approvals.

| ID / priority | Actor and requirement | SDL / dependencies | Acceptance and edge cases |
| --- | --- | --- | --- |
| APP-FR-001 / Core | B2C participant authenticates and can supply, skip, inspect, correct, or clear minimal cultural interests. | SDL-010, SDL-011, SDL-014 / NFR-001, NFR-002 | A skipped or cleared preference permits general exploration. A correction applies to subsequent requests. Another participant cannot inspect the context. |
| APP-FR-002 / Core | Visitor browses eligible works and opens a detail view of approved metadata, image, attribution, and availability. | SDL-006, SDL-010, SDL-013 / AV-FR-005, AV-FR-006 | A withdrawn work disappears on subsequent access. Missing optional information is marked unavailable. An empty set produces a usable empty state. |
| APP-FR-003 / Core | Visitor requests a grounded interpretation with applicable contributor credit and source references. | SDL-010–SDL-013 / APP-FR-001, APP-FR-002, ACIE-FR-002, ACIE-FR-003 | Two distinct user-supplied interests can lead to different cited connections while verified facts stay fixed. With skipped context or unavailable AI, show authorized general material and explain the limitation. |
| APP-FR-004 / Core | Visitor asks one text follow-up after the initial interpretation of the selected work, within the current session. | SDL-010, SDL-012, SDL-013 / APP-FR-003, ACIE-FR-004 | Show a grounded response with current sources and attribution. Exclude a revoked source. Bound off-topic and unsupported questions. On timeout keep artwork detail usable. No persistent conversation history is required. |
| APP-FR-005 / Core | Visitor explicitly records or withdraws purchase or rental interest. Before confirmation, show the recipient, what is shared, and whether the action records interest only or requests a commercial follow-up. | SDL-010, SDL-013, SDL-014 / APP-FR-001, APP-FR-002, AV-FR-006, NFR-002 | Confirmation records the selected type once. Stale availability blocks new interest. Contact is excluded from the minimal signal. If founder-approved follow-up is offered, the user explicitly requests it and separately authorizes any contact sharing. Withdrawal marks the signal inactive. No payment, reservation, binding order, or obligation results. |
| APP-FR-006 / Enhancement | Visitor saves and unsaves a work for later. | SDL-010, SDL-013 / APP-FR-001, APP-FR-002 | A saved work can be removed. Saving is separate from commercial interest. A withdrawn work exposes no restricted material when revisited. |
| APP-FR-007 / Core | Offer a personally relevant artwork suggestion with a grounded explanation from ACIE and keep direct browsing available. | SDL-010, SDL-012, SDL-013 / APP-FR-001, APP-FR-002, ACIE-FR-005 | Given the same eligible corpus and two distinct voluntary interests, show a meaningfully different work or evidence-linked rationale where supported. Show an unfamiliar work from a test fixture when a coherent link exists. With insufficient context or evidence, offer direct browsing or a clearly general suggestion. |

## Version boundaries and decisions

**v0.1 approved scope** — APP-FR-001–005 and APP-FR-007 complete the proof. Saving is optional. Art Voice supplies publication, rights, availability, and authorized access to interest signals. ACIE supplies grounding for suggestions, interpretation, and a single follow-up.

**Later proposed** — v0.2 deepens the B2C experience where evidence warrants it. v0.3 may add controlled cultural memory, multi-perspective exploration, or physical continuity with stable artwork references. v1.0 may extend B2B, commercial journeys, and engagement with acquired or rented art. Payments, checkout, logistics, and automated transactions are excluded from the proof.

**Open** — Define recruitment within the approved invited audience, allowable topic and session handling, detailed interpretation checks and fallback, and recipient and manual follow-up rules. EA-001 permits requested and appropriately authorized manual follow-up in principle. Collection or disclosure of contact information requires prior approval of the applicable rules and appropriate user authorization. See the [ACIE privacy boundary](ACIE_SPECIFICATION.md#context-and-privacy-boundary). Physical continuity, organizational access, durable cultural memory, real-time voice, unrestricted dialogue, and advanced multimodal functionality are deferred from the proof.
