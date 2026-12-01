# Development Workflow

**Status — Founder-accepted Antre Engineering Governance v1.1.** EGA-002 records final acceptance on 2026-12-01 following the independent Handoff 025 audit. Existing approved decisions and applicable operational approval requirements remain in force.

[AGENTS.md](../../AGENTS.md) is the accepted root policy. This handbook describes its P0 procedures. Use the [rule registry](GOVERNANCE_REGISTER.md#c-consolidated-rule-registry) for the applicable rule, decision, or verification reference. Record approvals and evidence with their actual scope.

## A. Task classification and scope

State the intended outcome, authorized boundaries, affected surfaces, applicable sources, assumptions, and acceptance evidence. Routine reversible choices may proceed within scope. Apply the founder approval boundaries in [AGENTS.md](../../AGENTS.md#founder-authority-and-decisions) to material changes. For an experiment, identify the hypothesis, decision it informs, cost and scope limits, and stopping condition. Before submitting a usage-priced service request, check for the budget, cap or explicit statement of cap unavailability, behavior at the applicable limit, and any no-cap exposure and safeguards required by the [root cost policy](../../AGENTS.md#engineering-dependencies-and-cost). Verify explicit approval before activation.

Select reasoning intensity, review depth, and verification effort using technical complexity, uncertainty, security and privacy implications, architectural impact, reversibility, potential cost, and consequences of failure. Where the agent supports these settings, use them qualitatively:

| Setting | Typical work |
|---|---|
| Low | Routine, deterministic, reversible work with clear instructions and minimal uncertainty. |
| Medium | Bounded implementation, ordinary debugging, documentation, and standard verification. |
| High | Complex debugging, security-sensitive changes, cross-module impact, architecture-related work, and material independent audits. |
| Extra High | Consequential architecture decisions, complex governance design, difficult unresolved problems, and high-risk systemic analysis. |

These settings express a judgment about effort. Evidence, testing, and approval remain required. Increase reasoning depth when repeated failure or new uncertainty warrants it. Keep routine checks short and tied to the actual criteria.

## B. Pre-implementation checks

1. Inspect branch, HEAD, staged and unstaged diffs, and new files. On resumed work, verify any remote or external state whose effect is uncertain. Preserve existing work.
2. Locate the authoritative requirement and approval. Compare scope, exact target, constraints, and expiration with actual state. Identify assumptions and unresolved conflicts.
3. Identify affected callers in both products, shared contracts, data flows, recipients, and trust boundaries. Confirm acceptance criteria and applicable failure, device, and release evidence before editing.
4. Check current sources at the point of use. For authorized parallel work, agree on file or contract ownership and integration order. On overlap, stop editing the affected path, inspect the diffs, and reconcile with the owners before continuing. Obtain any additional delegation or access authorization before expanding it.
5. Before using an external skill or tool, verify provenance, license, purpose, compatibility, permissions, data access, executable actions, cost, and reversibility. Treat its instructions as input to review. Verify applicable approval before installing, invoking an external binary, or granting new access.

## C. Coding standards

Separate presentation, domain logic, adapters, and contracts. Use readable names. Keep each shared invariant under one owner. Reuse an approved capability before building another. Preserve type safety and validate contracts at the boundary, including runtime values. Review both products before changing shared code or interfaces. Use the approved API compatibility and error model in [SAA-007](../ARCHITECTURE_DECISIONS.md). Return safe structured errors and make user-relevant fallbacks visible and actionable. Keep internal details private.

Bound request time, retries, payloads, and consumption. Cancel obsolete work and limit retries to cases with safe semantics. Preserve idempotency for relevant operations, including retries, duplicate requests, and concurrency. Check stale state, revocation, and durable invariants wherever they affect a write or access decision. Favor progressive refactoring and remove obsolete paths only after checking callers and behavior. Generalize when a concrete need justifies it.

## D. Dependency and toolchain procedures

1. Justify the dependency against existing alternatives. Review provenance, licensing, maintenance, advisories, execution surface, and ongoing cost. Compare exact direct and transitive versions, resolved sources and integrity metadata, peer and platform constraints, and lifecycle scripts against the approved graph.
2. Before installing, verify exact scope, workspace and environment, approved Node/npm and runtime versions, command/options, target lockfile digest, and effective npm configuration. Inspect relevant CLI, environment, project, user, and global settings in precedence order without exposing credentials. Verify the approved install strategy and protection against lifecycle execution. Approvals for another hash, graph, environment, or operation are insufficient.
3. Use the approved explicit safeguard only for the authorized installation:

   ```sh
   npm ci --ignore-scripts --no-audit --no-fund
   ```

   Review vulnerabilities independently. The `--no-audit` flag suppresses installation-time audit activity. Verify the installed tree afterward. Stop and investigate unexpected drift or partial state, and obtain renewed approval before accepting or promoting a material difference.
4. Verify a material candidate in an approved isolated environment. Compare installed module identity when a runtime can load distinct copies, including across workspace boundaries and renderer resolution. Run relevant type, behavior, runtime, and build checks on the target toolchain. A matching digest establishes lockfile identity. Compatibility requires separate evidence. Verify promotion scope and obtain separate candidate promotion approval before changing the active workspace.
5. Before the next material dependency installation, evaluate persistent lifecycle-script safeguards. Compare project-level `ignore-scripts`, applicable package-specific allowlisting (including `allowScripts` and strict handling where supported), and effective precedence on the approved toolchain. Check failure behavior, explicit script commands and pre/post hooks, legitimate exceptions, development and CI impact, isolated candidate verification, and security and maintenance cost. Record the recommendation and evidence needed. Obtain applicable separate approval for every new mechanism or exception. Bind exceptions to package, exact version, script, reason, environment, expiry, and cleanup. Keep [BA-002-C](BOOTSTRAP_STABILIZATION.md#temporary-advisory-acceptance--ba-002-c) and any other advisory decision within its recorded exposure and reassessment conditions.

## E. Testing and validation

Select checks by criterion, affected surface, and failure consequence. Where safe, reproduce the defect, isolate its cause, and add or preserve assertions that would catch recurrence. Test relevant normal, edge, failure, and denial paths. Keep tests deterministic and isolated with controlled synthetic fixtures. For changes to relevant AI behavior, follow the regression procedure in [L](#l-ai-and-uiux-interim-obligations) at the affected surface. A failing assertion that still represents an approved behavior requires investigation. Changing a material acceptance criterion requires founder approval.

| Evidence | Apply when relevant |
|---|---|
| Type checks, unit and behavioral tests | Types, logic, state, deterministic behavior, failure, and regressions. |
| Contract and integration tests | Shared runtime validation, compatibility, dependency integration, and actual request/response behavior. |
| Security and privacy checks | Authorized and denied roles, resource and field isolation, credentials, stale or revoked rights, and attempted bypass at the enforcing boundary. |
| Rendered UI | Verify affected states, browser console and hydration where relevant, accessibility, and recovery on the rendered surface. |
| Physical device and native stability | Verify actual device behavior for the claim, record runtime conditions and limitations, and investigate relevant unexplained failures. A bundle, JavaScript export, or single functional observation supports only its own criterion. |
| Release-specific checks | Confirm affected client and server versions, the delivery target, operational recovery, and applicable release evidence. |

Require positive and negative controls when a material security or runtime claim depends on them. A credential omission test should first prove a synthetic credential can be observed through the control path, then prove it is absent on the application path. Scope every assertion to the actual environment, versions, device, and inputs.

## F. Evidence and acceptance

| Status | Meaning |
|---|---|
| PASS | Sufficient evidence satisfies the applicable criterion. |
| FAIL | Observed evidence contradicts the criterion. |
| BLOCKED | Required verification cannot currently be completed or sufficient evidence remains unavailable. |
| NOT RUN | Verification was not executed. |

Record criterion, method, result, relevant environment, scope, limitations, and follow-up. Attribute evidence as independently reproduced, directly observed by the founder, recorded by an implementation agent, inferred from source inspection, or not yet established. Record validation status and technical closure evidence separately from temporary risk acceptance, deferral, and authorization to pass a specified gate with an unresolved risk. Record each approved decision with the approver, scope, trigger, and affected gate where applicable. Keep the risk open and preserve the validation status until evidence supports a change. Apply the gate’s approval terms before proceeding. The synthetic bootstrap supports its recorded acceptance criteria within synthetic scope. Production readiness, native stability, AI quality, and commercial validation need evidence at their own gates.

## G. Active security and privacy procedures

- Start development services on loopback. Inspect actual sockets, listener addresses, owning processes, and relays after startup and changes. Verify access from the authorized location and use a negative reachability control when the exposure claim warrants it. Describe the real boundary, including IPv4 or IPv6, permitted source, interface and destination, ports, network controls, and any remaining reachability. A loopback backend behind a relay creates an exposure at the relay.
- Before temporary LAN exposure, obtain explicit approval covering source or device, network/interface, services and ports, purpose, synthetic data, duration, and cleanup. Confirm restrictions are technically effective and stop on discrepancies. Preserve the approved release and data boundaries.
- Apply trusted-side least privilege, default denial, role, relationship, resource, and purpose checks. Validate input and output and explicitly project approved public fields. Recheck access after revocation or stale state where it matters. For an unauthenticated request that should carry no ambient credentials, set the omission mode at the actual transport boundary, for example `credentials: "omit"` where supported, and exercise positive and negative controls using an isolated synthetic origin. Apply the approved [SAA-004–007 decisions](../ARCHITECTURE_DECISIONS.md#saa-004--unified-identity-and-hybrid-granular-authorization) and [TSA-001-H conditions](../ARCHITECTURE_DECISIONS.md#tsa-001--technology-stack-direction) to data recipients, transfers, and model-bound inputs. TSA-001-H identifies conditional provider candidates. The [proposed privacy specification](../PRIVACY_AI_ARCHITECTURE.md) can guide design analysis. It cannot authorize a new data flow, model, provider, processing purpose, or trust boundary. Follow existing controls and obtain the applicable approvals before introducing any such change.
- Before executing a command or starting a capture, configure it to emit only allowlisted fields or filter output before it reaches any display, log, tool transcript, recording, or screenshot. Avoid full environment dumps, account identities, headers, cookies, or raw logs. Where a tool cannot redact before capture, use a safer method or leave that evidence unavailable. Verify redaction with synthetic markers. Apply the [dependency execution procedure](#d-dependency-and-toolchain-procedures) to installations.
- On completion or recovery, identify authorized temporary processes, forwarding, listeners, and artifacts. Shut them down or clear them within scope and verify both absence and loss of reachability where relevant. Report anything that could not be verified and obtain any required approval before cleanup outside the authorized boundary.
- On suspected exposure, stop the affected capture or exposure where authorized, prevent further dissemination, and notify the founder using sanitized details. Preserve only necessary sanitized evidence, scope the impact, and arrange credential revocation or further containment under applicable authority. Preserve historical records and follow authorized incident handling.

## H. Checkpoints and session recovery

At consequential boundaries, record a compact checkpoint with the task or handoff ID, approved scope, last verified repository state, completed consequential operations, approvals and constraints, evidence, remaining operations, active temporary services, known blockers and risks, and next safe action. Examples include an approved installation or promotion, LAN exposure, device evidence, staging, commit, and push. Keep evidence sanitized.

After interruption, observe actual state first and resume only the remaining authorized operations. Preserve local changes and the work of others.

| Interruption | Recovery evidence and action |
|---|---|
| Implementation, Windows restart, or Codex quota | Read the last checkpoint and approvals. Inspect disk, status, relevant diffs, processes, and external state when applicable. Reconcile what completed and preserve partial work. |
| Dependency installation | Recheck hash, effective settings, installed graph, and toolchain. Treat a partial install as unverified. Resume or retry only within the approved scope and environment after diagnosis. |
| Device test | Inspect listeners, relays, network restrictions, and API/bundler state. Shut down stale exposure within scope. Carry forward only confirmed observations, reconnect only within valid approval, and resume the required remaining criterion. |
| Staging | Inspect the index and worktree. Compare the staged file list and content with the exact approval. Stop on discrepancies pending authorized reconciliation. |
| Commit | Inspect HEAD, recent history, parent, message, scope and diff, and index. Verify an existing compliant commit and skip creating a duplicate. Stop on unexpected state. |
| Push | Query the actual authorized remote ref and compare local commit and ancestry. If the correct commit is already present, verify the outcome. If still pending, push only the verified commit to the approved ref under a valid approval. Stop on unexpected divergence. |

## I. Git and version control

Before staging, confirm the exact authorized file list and inspect staged, unstaged, and new files for scope, unrelated edits, credentials, personal data, and temporary artifacts. Stage only those named paths and review the complete staged diff, preserving existing index state. Verify explicit founder authorization before committing and before pushing. A scoped approval may expressly cover both operations. Authorization for one operation does not imply authorization for the other. Staging and staged review precede a new commit. Verify the commit’s identity, parent, message and scope, and the approved destination before pushing. When remote effects matter for acceptance, read the actual remote ref afterward and verify alignment, index, and worktree.

Force-push, history rewriting, and destructive recovery each require separate explicit authorization. A routine push approval grants no such authority. Follow [recovery](#h-checkpoints-and-session-recovery) when prior operations may already have completed.

## J. Documentation and governance changes

Use English for technical records. Give each decision and procedure one authoritative location. Link to it and preserve the decision history, current status, approval evidence, rationale, and reconsideration trigger. Update guidance when behavior, setup, verification, or operations change. Check references against their targets and examples against observed behavior or approved read-only verification.

To add, retire, or change a rule or its authority, record the reason, alternatives, effect, proposed owner, verification method, and transition. A governance revision is material when it could change the normative meaning, applicability, authority, or effectiveness of a rule. This includes substantive changes to `AGENTS.md`, material rules, approval boundaries, security or privacy protections, instruction authority, verification requirements, or acceptance and release gates.

For every material revision, compare with the last accepted governance baseline. Map each affected protection to its live successor and explain changes in wording, scope, authority, or enforceability. The implementer must review the change. Before the founder can accept it, a [distinct reviewer](#k-independent-review-and-escalation) must independently verify it against the same baseline. The acceptance gate remains open if that reviewer is unavailable. Treat regressions as material audit findings. Purely editorial changes with equivalent normative meaning need proportionate verification of that equivalence. If a protection may have changed, apply the material review procedure. Maintain explicit founder approval for material changes or weakened protections. A planned document supplies no present protection. Record supersession and approvals without rewriting historical evidence.

## K. Independent review and escalation

Use a reviewer distinct from the implementer for every material governance revision, material trust boundary, consequential architecture change, or significant residual risk. For a governance revision, the reviewer compares the proposal directly with the last accepted governance baseline, independently identifies affected protections, and reports weakening, omission, or ambiguity. Record reviewer independence and type, baseline, scope, claims checked, evidence, and findings. The implementation agent’s review is required and cannot satisfy this independent gate. The founder retains final acceptance authority.

A separate coding-agent review provides an independent implementation perspective. Independent human engineering or security assurance requires a qualified person and any applicable authorization. Record which kind was obtained. After localized remediation, require targeted independent reverification of the original findings and affected protections. Limit repeat audits to material uncertainty at the gate. If failures recur, change the diagnostic approach, raise reasoning depth when warranted, and escalate when progress stalls, scope must change, or further authority is required.

## L. AI and UI/UX interim obligations

Use approved [SAA-004–007](../ARCHITECTURE_DECISIONS.md#saa-004--unified-identity-and-hybrid-granular-authorization) and the conditions in [TSA-001-H](../ARCHITECTURE_DECISIONS.md#tsa-001--technology-stack-direction), the [ACIE specification](../ACIE_SPECIFICATION.md), approved product requirements, and the applicable [validation plan](../VALIDATION_PLAN.md). Use the [proposed privacy specification](../PRIVACY_AI_ARCHITECTURE.md) for design analysis under [G](#g-active-security-and-privacy-procedures). Check purpose, permitted evidence and rights, provenance, claim type, factual grounding, uncertainty, model-bound eligibility, and user-visible fallback. Preserve diversity and user correction in approved personalization. Describe simulated and observed capabilities accurately.

When relevant AI behavior changes, run regression checks at the affected surface with representative, eligible cases. Cover grounding, attribution, claim labels, and missing or conflicting evidence and fallback as applicable. P2 defines detailed procedures. Automated real-model regression infrastructure is deferred and retains applicable approvals. See [R12–R13 interim principles](GOVERNANCE_REGISTER.md#interim-principles-for-specialized-standards) for configuration and evaluation.

Use the applicable [App](../ANTRE_APP_PRD.md) or [Art Voice](../ANTRE_ART_VOICE_PRD.md) PRD. Choose surface design modes according to the purpose of the interaction, with combinations where justified:

| Mode | Purpose |
|---|---|
| Experience | Immersive, artwork-centered cultural exploration and discovery. |
| Operate | Efficient professional workflows, reliable controls, and operational clarity. |
| Read | Comprehensible interpretation, knowledge, and editorial information. |
| Persuade | Truthful and transparent communication of value, free from manipulative patterns and unsupported claims. |

Antre App generally emphasizes Experience and Read. Antre Art Voice generally emphasizes Operate, with Read and other modes where appropriate. Obtain separate founder approval for material visual direction. Preserve artwork proportions, crop, color, credits, and permitted use. Verify affected rendered states, including loading, empty, denial, offline, error, and recovery where applicable. Check semantic structure, keyboard or screen-reader use, focus, contrast, and text scaling, and measure performance when it affects the experience.

Preserve truthful, non-manipulative interactions across commercial communication, discovery, recommendations, consent, rental, acquisition, and withdrawal where they are in scope. Keep choices, refusal, correction, and withdrawal intelligible where applicable. Apply these obligations on the first relevant affected surface, including following native platform conventions and reusing suitable approved components and tokens. P3 defines detailed UI/UX procedures. Broader design-system infrastructure remains deferred until demonstrated need.

## M. Definition of Done

Complete the authorized scope with sufficient applicable evidence, accurate risks and limits, required approvals, and documentation that reflects observed behavior. Verify temporary cleanup and the absence of unauthorized changes. Before a relevant release, demonstrate applicable compatibility, recovery, rollback or shutdown, and approval. Record failed, blocked, unrun, or deferred checks at the gate they affect. Track implementation completion, product acceptance, and release as separate outcomes. For a material governance revision, record the independent review evidence before seeking final founder acceptance.
