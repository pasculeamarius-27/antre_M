# Antre Art Voice PRD

**Status** — v0.1 functional baseline approved under [EA-001](MVP_SCOPE.md#founder-approval-ea-001). Approved strategy comes from [SDL-001–SDL-014](STRATEGIC_DECISION_LOG.md) and the [product vision](PRODUCT_VISION.md). Shared NFRs are defined in the [ACIE specification](ACIE_SPECIFICATION.md).

## Purpose, stakeholders, and jobs

Antre Art Voice is a Cultural Intelligence & Commercial Enablement Platform. It gives professionals standalone value from articulating, organizing, and communicating knowledge, and contributes permissioned knowledge and opportunities to Antre App. Recognition, legacy, productivity, opportunities, direct monetization, and revenue participation are strategic incentives. Economic mechanisms and terms remain open. (SDL-001, SDL-008)

| Approved stakeholder | Value and job to be done | Journey |
| --- | --- | --- |
| Independent Visual Artists | Articulate a practice, preserve its knowledge and legacy, communicate through an AI-assisted artistic voice, and enable commercial discovery. | Register a work, develop and review a contribution, choose permitted uses, and indicate availability. |
| Artist-Run Spaces | Articulate collective identity and legacy, support experimental curation, build community and visibility, and sustain activity through a collective voice. | Contribute collective context, review it through an authorized representative, and share it with audiences. |
| Commercial Art Galleries with Physical Exhibition Spaces | Organize gallery knowledge, support curation and marketing, understand audiences and collectors, and enable conversion through a gallery voice. | Contribute exhibition context and manage represented works within granted rights. |
| Curators | Contribute research, conceptual context, critical interpretation, and curatorial perspectives. | Associate independently attributed research or interpretation with a work or exhibition. |
| Cultural Mediators | Contribute educational approaches and audience-oriented context that makes engagement accessible and personally relevant. | Associate independently attributed mediation material with a work or exhibition. |

Journeys express SDL-002–SDL-007 and SDL-013. The independent artist journey is the approved v0.1 focus. Other journeys preserve professional independence and contribution rights. A person can hold multiple roles and memberships under one identity. Artwork identity, authorship, cultural contributions, representation, exhibition rights, and commercial rights remain distinct. Access follows authority and permitted use. Ending a relationship does not reassign authorship or transfer rights. (SDL-006, SDL-007)

## Functional requirements

The table records the approved v0.1 functional scope. Core capabilities are required for the proof. Shared controls NFR-001–NFR-004 apply throughout. Acceptance criteria guide verification. Detailed technical checks and implementation choices remain subject to clarification and applicable approvals.

| ID / priority | Actor and requirement | SDL / dependencies | Acceptance and edge cases |
| --- | --- | --- | --- |
| AV-FR-001 / Core | Artist authenticates and manages a minimal independent artist profile. | SDL-002, SDL-006 / NFR-001, NFR-002 | Given two authorized participants, each can edit their own profile. An expired session or another participant cannot change it. Profile identity alone grants no rights over a work. |
| AV-FR-002 / Core | Artist registers a work with an image, metadata, source and usage rights, under a stable artwork identity. | SDL-006, SDL-013 / AV-FR-001 | One work remains identifiable through corrections. Invalid or interrupted submissions can be retried without creating a second work. Unclear rights block the affected use. |
| AV-FR-003 / Core | Artist uses a short AI-assisted interview to generate structured cultural knowledge drafts linked to the work and source responses. | SDL-002, SDL-013 / AV-FR-002, NFR-003, NFR-004 | Draft includes attribution and distinguishes artist statements from AI suggestions. Failure preserves supplied material and allows direct editing. A draft grants no downstream permission. |
| AV-FR-004 / Core | Artist reviews and edits the contribution and explicitly grants or withdraws publication and AI-use permissions independently. | SDL-006, SDL-007, SDL-013 / AV-FR-002, AV-FR-003 | If publication is granted and AI use withheld, the contribution can be published within rights and ACIE excludes it. A material edit requires fresh review of the edited content. Withdrawal stops subsequent affected use under NFR-003. Approval preserves attribution and leaves factual verification separate. |
| AV-FR-005 / Core | Artist publishes the eligible artwork and approved cultural material to the controlled proof audience. | SDL-001, SDL-006, SDL-013 / AV-FR-004 | Given eligible rights, review and publication approval, the work is discoverable in Antre App. Withheld or withdrawn material is unavailable for affected display, including previously fetched copies on subsequent access. |
| AV-FR-006 / Core | Artist with appropriate commercial rights indicates acquisition and rental availability separately. | SDL-006, SDL-013, SDL-014 / AV-FR-002, AV-FR-005 | When only rental is available, purchase interest cannot be submitted. Unknown or withdrawn availability disables the affected option. Availability creates no reservation or obligation. |
| AV-FR-007 / Core | Authorized artist or designated Antre operator receives minimal interest records. A restricted queue or authorized manual handoff is sufficient. | SDL-001, SDL-006, SDL-013, SDL-014 / APP-FR-005, NFR-001–002 | A confirmed signal exposes the work, acquisition or rental option, and active or withdrawn status to the authorized recipient only. The record excludes contact details. If manual follow-up is separately approved and requested, any contact sharing needs separate authorization. |

## Version boundaries and decisions

**v0.1 approved scope** — AV-FR-001–007 support the proof. Antre App consumes eligible published material and availability and owns interest submission. ACIE consumes authorized reviewed material and source labels. The recipient mechanism closes the feedback loop. Dashboards, analytics, notifications, and automated follow-up are optional or deferred.

**Later proposed** — v0.2 hardens artist workflows. v0.3 considers evidence-backed expansion to other professional workflows. v1.0 considers broader commercial enablement under separately approved rights, terms, and operating processes. Defer collective administration, advanced representation and transfer flows, automated transactions and contributor payouts. Preserve profile and artwork identity through any future relationship changes.

**Open** — Define invitation and rights verification procedures, publication and AI-use terms, and effects of revocation on prior outputs. Confirm authorized recipients, access, retention, withdrawal handling, and operating and data-handling rules. EA-001 permits requested and appropriately authorized manual follow-up in principle. Collection or disclosure of contact information requires prior approval of the applicable rules and appropriate user authorization. Representative authority and dispute resolution remain open for professional expansion.
