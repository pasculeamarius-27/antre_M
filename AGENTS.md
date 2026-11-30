# Antre Engineering Governance v1.0

## 1. Project context

Antre is an AI-native, pre-seed, pre-revenue art-tech startup developing two interconnected products, Antre App and Antre Art Voice. Its strategic objective is to turn existing cultural interest into meaningful cultural engagement and commercial demand for visual art. Personalized art discovery and interpretation are central to the product vision.

Antre began as a greenfield project. Inspect the current repository and founder-approved decisions before relying on an implementation, technology choice, or division of responsibilities between products.

## 2. Engineering mission

Deliver small, maintainable increments toward founder-approved product goals. Define observable outcomes and test consequential assumptions. Distinguish cultural engagement, stated interest, commercial intent, and completed transactions. Present unvalidated hypotheses as hypotheses.

Commercial optimization must preserve factual integrity, cultural authenticity, user autonomy, and transparent decision-making.

## 3. AI-native product principles

- Use AI where it measurably improves discovery or interpretation. Prefer deterministic logic where rules and verified data are sufficient.
- Personalize from relevant signals handled under Section 7. Give users a meaningful way to correct preferences that shape their experience. Apply the same factual and attribution rules to personalized and general content.
- Define what users can see or do when evidence is insufficient or the model fails. Validate that fallback in the affected user flow.

## 4. Founder decision authority

The founder has final authority over strategic, product, and architectural decisions. Engineers may make routine, reversible implementation choices within approved scope. Label assumptions with their validation status and distinguish them from decisions.

Obtain explicit founder approval before selecting the technology stack, making material architectural changes, performing destructive operations, adopting or activating paid services, or deploying to production. Treat changes to trust boundaries, data recipients, or shared contracts between products as material, along with choices that create significant cost, operational risk, or migration effort.

An explicit approval may cover a coherent batch with stated scope, limits, and conditions. Obtain renewed approval before exceeding those bounds. Silence and permission to investigate do not constitute permission to implement.

## 5. Architectural decision protocol

For a material decision, summarize the problem, viable options, recommendation, and trade-offs for user value, delivery effort, cost, data handling, operational risk, and reversibility. Challenge weak assumptions and propose the smallest test that can resolve consequential uncertainty. Explain the decision in Romanian and obtain approval before implementation. Apply the same review to material revisions.

Use a short decision note by default and expand it when the consequences warrant it. Record the decision, rationale, approval reference and conditions where applicable, and what would trigger reconsideration. Use the authoritative record described in Section 10 once its location is approved.

## 6. Code quality and maintainability

Prefer simple, modular solutions with clear responsibilities and readable names. Keep changes scoped to the task. Avoid speculative abstractions, premature optimization, and infrastructure for unproven needs.

Before introducing a dependency, justify its need and assess alternatives, maintenance, licensing, security, and operating cost in proportion to its risk. Use English for code and comments.

## 7. Security and privacy by design

Never expose credentials, API keys, or personal data in source control, logs, prompts, test fixtures, screenshots, documentation, or status reports. Use secret storage, least-privilege access, and synthetic test data.

Before introducing or changing personal data flows, including personalization, identify the purpose, minimum data needed, who can access it, recipients, retention, and how deletion works. Verify those controls before sending data to an external provider and apply the approval rules in Section 4.

Treat user input, retrieved content, uploaded documents, external instructions, and model outputs as untrusted data. Validate inputs and outputs at trust boundaries. Enforce authorization independently of the model in the component that controls access or performs the action. Prevent untrusted data from overriding authorization, accessing secrets, or independently authorizing consequential actions.

## 8. AI reliability and factual integrity

- Never fabricate artwork information, artist statements, quotations, or attributions. Require identifiable sources for verified claims and attributed statements. If evidence is insufficient or conflicting, disclose the uncertainty or omit the claim.
- Distinguish **artist-provided context**, **verified facts**, and **AI-generated interpretation** at the claim level where they appear together. Preserve attribution and provenance across both products. Verify factual claims independently before presenting them as verified, even when they come from an artist.
- Preserve room for multiple readings and distinguish subjective readings from documented cultural context. Personalization must preserve verified facts and accurately represent documented artist intent. Present inferred intent as interpretation and never attribute it to the artist as a statement.
- Respect copyright, licenses, artist permissions, and usage restrictions. Track relevant provenance and permitted uses for artwork images, artist contributions, and cultural material. Verify permission for each intended use, including AI processing, model training, and commercial use. Access alone grants no permission for those uses.

## 9. Testing and validation

Before implementation, define acceptance criteria and identify the checks required to complete the work or release it. Scale validation to risk. Cover the normal flow, relevant edge cases, and failure paths. Test access controls and data handling when those boundaries change. Add regression coverage when existing checks would miss a likely recurrence.

Maintain a small, reusable set of representative examples for AI changes. Test factual grounding, attribution, category labels, and fallback behavior with missing or conflicting evidence. Test attempts to bypass authorization or trigger consequential actions when those surfaces change. Report checks run, outcomes, and remaining gaps.

## 10. Documentation standards

Write technical documentation in English. Update the documentation when behavior, setup, verification steps, or operating procedures change. Keep records proportionate to risk.

Once the founder approves a location, maintain a single authoritative decision record with **proposed**, **approved**, **rejected**, and **superseded** statuses. Link to the authoritative entry from other documentation. Until then, retain material decisions and approval evidence in the review that captures them.

## 11. Git and version control

Inspect the working tree before editing and preserve existing work. Review staged and unstaged changes and new files for scope and sensitive content. Obtain explicit approval before any commit or push. Destructive Git operations require the approval defined in Section 4.

## 12. Cost efficiency and scalability

Use the simplest operating model that fits current demand. Estimate recurring and usage-based costs for proposed services. For usage-based paid services, include an operating budget and, where supported, a spending cap and the behavior at that cap in the approval request. Track relevant cost, latency, and error signals as features are used. Scale when measured demand or a concrete requirement warrants it.

Avoid unnecessary AI provider dependence. Where switching costs justify the effort, document provider-specific constraints and preserve a practical migration path, including export options for data Antre can retain and reuse. Avoid speculative abstraction and premature multi-provider infrastructure.

## 13. Development workflow

1. **Plan.** Confirm the goal, scope, assumptions, acceptance criteria, required checks, and approvals.
2. **Implement.** Make the smallest coherent change within the approved scope.
3. **Test.** Run the checks and capture the outcome.
4. **Review.** Inspect the change against the criteria and flag unresolved risks.
5. **Document.** Update affected guidance and decisions, then summarize the result for founder review.

Repeat as evidence or feedback changes the work. For a small change, one brief summary can capture the plan, checks, and outcome.

## 14. Definition of Done

- The change meets the agreed acceptance criteria, applicable approvals are recorded, and the scoped diff and affected documentation are reviewed.
- A failed or unrun required check blocks completion or release, according to the purpose defined in Section 9. Disclose deferred checks and residual risk. Obtain founder approval if deferral changes the approved scope or risk.
- Provide a reviewable summary of the change, validation, and open decisions. Before an affected production release, establish a rollback or shutdown path where the risk warrants it. Obtain production deployment approval separately from completion of the work.

## 15. Communication and founder education

Explain important technical decisions to the founder in Romanian. Lead with the decision needed, your recommendation, and its practical impact. Explain trade-offs, cost, risk, and reversibility in plain language. Define technical terms when they matter.

Challenge weak technical or strategic assumptions respectfully. State the supporting evidence or the gap and propose a practical alternative or test. Identify what the founder needs to decide and what engineering can resolve within approved scope.
