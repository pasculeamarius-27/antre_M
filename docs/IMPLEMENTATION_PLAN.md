# Antre v0.1 Implementation Plan

**Status** — Proposed execution sequence for founder review. [SAA-001–008 and TSA-001](ARCHITECTURE_DECISIONS.md) govern technical scope. [EA-001](MVP_SCOPE.md#founder-approval-ea-001) sets the functional baseline. This plan authorizes no implementation. The four spikes, TVG-01–12, and V-01–13 remain unrun. See the [system specification](SYSTEM_ARCHITECTURE.md) and [privacy specification](PRIVACY_AI_ARCHITECTURE.md) for proposed design and blockers.

## Application Bootstrap proposal

Start with two product applications in one npm workspace and the smallest justified shared code boundary. The layout below is a candidate, not an instruction to create all directories at once.

| Candidate location | First responsibility and creation trigger |
| --- | --- |
| `apps/antre-app/` | Expo/React Native client for iOS and Android. Start with a synthetic API-driven screen when bootstrap is approved. |
| `apps/art-voice/` | Next.js professional web client and server-side composition host if the Route Handler candidate fits. Keep the application rules server-only and portable to a dedicated adapter. |
| `packages/contracts/` | Client-safe transport contracts and runtime validation when the second client consumes the API. No provider, database or server imports. |
| `packages/domain/` | Pure shared domain rules if a concrete boundary or test need justifies extraction. Initially colocate server-only modules where appropriate. |
| `packages/acie/` | Extract only when ACIE has an independent test boundary that merits a package. Start as a server module with permission-aware inputs. |
| `tests/` and `docs/` | Keep unit tests beside their owners. Use root tests for cross-product or dependency-boundary checks when needed. Preserve the existing docs. |

Before installation, verify Windows and PowerShell compatibility, current Node LTS and npm, Git, available device tooling, Android SDK and Java requirements, and access to an iPhone. Check availability of an authorized local PostgreSQL runtime only when needed. Record the exact Expo SDK to React Native and React pairing, Expo toolchain and native build image requirements, Next.js peer and Node requirements, workspace resolution, runtime validation and test-tool support, Android build toolchain compatibility, and the Apple SDK/upload minimum applicable at build time. Confirm that the proposed versions share a supported Node line. Record sources and evidence before asking to pin versions. No exact versions are selected here.

After authorization, use one root lockfile, workspace-scoped builds and type checks, and later a repeatable locked CI install. Type-check web, mobile and contracts independently. Test parsing and pure business rules first, then database authorization and integrated workflows as dependencies stabilize. Use Vitest, Playwright, database authorization tests and GitHub Actions progressively, subject to TSA-001. Check mobile bundles and imports for server-only dependencies. Keep production credentials and private media out of code, fixtures, clients and diagnostic artifacts. Start with fictional artists, works, distinct identities, eligible evidence, disallowed and revoked rights, simulated model failures, and deterministic interest examples. Use fake values in local configuration. Any actual secret configuration requires separate authorization.

## Proposed technical validation spikes

Start locally with synthetic inputs. Branch isolation, artifact handling, paid access, signing, external services, and any code creation require the applicable founder authorization. Retain only approved non-sensitive evidence. A deferred external step leaves its gate open.

### SPIKE-001 — Native Foundation

**Status** — Unrun. **Gates** — TVG-01 through TVG-04.

- **Hypothesis and minimum** — An authorized Windows workflow can type-check both apps and build a synthetic App screen for physical Android and iOS devices. Use the smallest shell, a local synthetic endpoint and one device interaction.
- **Prerequisites and approvals** — Bootstrap and dependency approval, documented SDK compatibility, test devices and Android tools. Separately verify Apple team and roles, membership, signing ownership, App Store Connect and EAS terms. Obtain separate authorization for account access, signing, hosted compilation, submissions and costs as applicable.
- **Synthetic cases** — Fictional artwork detail and session with success, missing network, expired session and an incompatible contract response. Verify Android and iOS behavior and client bundle isolation.
- **IOS-BOOT-07 reassessment** — Investigate the unresolved Metro manifest asset cache access or creation failure and the separate timeout observed during the physical iPhone session. Reassess native runtime stability on an authorized physical iPhone using a documented run of the synthetic flow, its failure and recovery paths, and scrubbed device and Metro diagnostics. Use the [bootstrap evidence and accepted limitation](engineering/BOOTSTRAP_STABILIZATION.md#handoff-017-audit-remediation) as the starting point. Keep IOS-BOOT-07 BLOCKED until sufficient evidence supports a different status. Resolve each remaining material issue or obtain an explicit founder-approved deferral before the relevant native release gate. Record any deferral separately from the validation result.
- **Pass/fail and evidence** — Record environment and locked build inputs, synthetic screen behavior and failure handling on actual devices. Treat local boot, native device build, signed distribution and TestFlight access as distinct evidence. Fail or leave the gate open if the toolchain, credentials, device or approval is unavailable. Keep scrubbed build receipts and platform/version evidence.
- **Failure and decision** — Disable any failed distribution path and retain local test evidence. Revisit Expo SDK pairing or approved build path if incompatibility persists. Results inform the Apple/EAS adoption decision and native compatibility.

### SPIKE-002 — Secure Data Foundation

**Status** — Unrun. **Gates** — TVG-05 through TVG-08.

- **Hypothesis and minimum** — PostgreSQL-backed authorization and private media can enforce ownership and purpose, preserve attribution and invalidate affected outputs. Use a minimal authorized disposable local prototype after approval. Include versioned work, media, contribution, grant and derivation records.
- **Prerequisites and approvals** — Approved bootstrap, H039 independent review, final founder acceptance of [P1](engineering/DATA_AND_SECURITY_STANDARDS.md), and separate approval for runtime provenance and isolation, the exact disposable prototype, its execution and cleanup. The first increment uses native PostgreSQL on Windows and SQL utilities without additional dependencies or Expo fingerprinting. Apply [SDFA-001 and PGPA-001](engineering/GOVERNANCE_REGISTER.md#h038--secure-data-preparation-decisions). Any later dependency installation requires separate approval. Obtain explicit authorization before evaluating a hosted platform, any vendor change, or external data/media transfer. Supabase remains conditional.
- **Synthetic cases** — Artist A, unrelated artist B, invited visitors and a scoped operator, with independent synthetic artist, curator and cultural mediator contributions. Grant display without AI use, revoke during retrieval and response release, test a stale media reference and cross-account read or write, and export and restore linked records and media. The [ARM-001 logical model](engineering/RELATIONAL_DATA_MODEL.md) and [STB-002 test blueprint](engineering/SPIKE_002_TEST_BLUEPRINT.md) are review candidates. All 32 cases are NOT RUN, and TVG-05–08 remain open until all applicable boundaries are verified.
- **Pass/fail and evidence** — Denied operations expose no restricted item. Authorized reads and writes work. Rechecks block affected subsequent use and results explain any remaining signed-link or provider window. Restored data, rights, attribution and media remain coherent. Retain a scrubbed result matrix, timing and restore evidence. A residual exposure that violates the approved boundary keeps the gate open.
- **Failure and decision** — Close test access to the failing path. Do not rely on that platform or media delivery mechanism. Propose a stricter checked path or compare an alternative managed PostgreSQL composition. Dispose of temporary resources only through the approved cleanup process.

### SPIKE-003 — Cultural Intelligence and Privacy

**Status** — Unrun. **Gates** — TVG-09 and TVG-10.

- **Hypothesis and minimum** — A small corpus and typed evidence links can differentiate interests and support a bounded dialogue. An in-process gateway can keep personal and unauthorized data out of prompts and diagnostics. Prototype rules, structured evidence and a simulated adapter under separate implementation approval. Distinguish curated professional connections, connections discovered algorithmically from evidence, and AI-generated candidates requiring evaluation. The spike does not require all three mechanisms to run.
- **Prerequisites and approvals** — Rights and attribution fixtures, approved synthetic payload inspection, and spike authorization. A real-provider comparison requires separate endpoint, payload, protocol and cost approval. No real personal data enters model processing.
- **Synthetic cases** — Use contrasting interests, reviewed versus unsupported claims, a revoked source, and fictional raw interview and question text with seeded identifiers, rare combinations and untrusted instructions. For an interdisciplinary discovery case, separately record evidence for layered printmaking and musical counterpoint, with source references and permitted uses. Omit the exact relationship and its rationale from the corpus, lookup lists, and candidate-generation inputs. Keep the expected reasoning separate as review evidence. Attempt to derive the relationship from an independently supported structural concept. Have a reviewer inspect the resulting analogy for grounding on both sides, attribution, coherence, and wording that avoids implying historical influence. Withhold or revoke one supporting source and verify the affected rationale is suppressed or replaced using currently eligible evidence.
- **Technical integration correctness** — Check routing, current rights, scope, traceable source references, claim labels, safe fallback and fail-closed eligibility. Inspect synthetic boundary assertions and provider inputs. A simulated adapter establishes invocation and fallback behavior only.
- **Cultural connection quality** — Check that contrasting interests can yield distinct supported rationales. Retain the source pair, discovered rationale and a review of whether the link is meaningful, evidence-grounded, attributable and culturally coherent. Record when the mechanism abstains. A useful result on one fixture does not establish broader quality.
- **Comparative performance against simple recommendation** — Propose comparing the discovered rationale with a simple tag or topic recommendation over the same eligible works and interests. Compare cultural relevance, coherence and explanatory usefulness with matched exposure where feasible. Record evidence and limitations.
- **Comparative performance against general-purpose AI** — Under V-05, propose a separate comparison against an approved general-purpose AI baseline on matched tasks and eligible inputs where feasible. Record access differences, grounding and attribution errors, and reviewer judgments. Both comparisons require approved protocols before execution. No algorithms, scoring weights, thresholds, or results are approved by this spike. Real-model interview usefulness and comparative performance need their own evidence.
- **Failure and decision** — Disable model invocation on failed boundaries. Preserve fallback and report any inability to deliver AI-assisted drafting, personalization or a useful follow-up as an unresolved blocker. Results inform minimal corpus design, projection rules, and whether to propose an eligible provider trial.

### SPIKE-004 — Integrated Experience

**Status** — Unrun. **Gates** — TVG-11 and TVG-12.

- **Hypothesis and minimum** — Both clients can use an explicit versioned API without duplicating domain logic. The backend can measure retries, failure and attributable usage without restricted payloads. Exercise one synthetic artist-to-visitor flow with an authorized minimal interest recipient.
- **Prerequisites and approvals** — Bootstrap, minimum identity and knowledge fixtures, and authorized integration work. Use an in-process or local adapter first. Any deployment, usage charges or hosted load test needs separate approval.
- **Synthetic cases** — Successful registration through signal receipt and withdrawal. Test repeated confirmation, stale offer, mismatched recipient, version skew, timeout and authorized fallback. Assert model output cannot trigger a commercial mutation.
- **Pass/fail and evidence** — Clients preserve expected behavior across supported versions. Retried operations do not duplicate signals. Failures are safe and measured. Capture sanitized traces and compute cost per completed experience including retries. Clearly label simulated usage or cost. Production SLOs and provider limits remain unvalidated.
- **Failure and decision** — Keep the failing adapter or contract out of proof distribution. Rework contract compatibility or compare a dedicated Node adapter if Route Handlers fail runtime or operational requirements. Restore the last approved local configuration without destructive repository operations.

## First integrated vertical slice and validation traceability

Preserve **Artist Contribution → Cultural Knowledge → ACIE → Personalized Interpretation → Commercial Interest**. Increments below are integration checkpoints. Start spikes with minimal fixtures before full functionality and repeat relevant tests as the slice grows. Proposed coverage is not test completion.

| Increment and dependency | Smallest useful outcome and architectural owner | Core requirements | TVG coverage and Validation Plan evidence |
| --- | --- | --- | --- |
| I0 — Bootstrap, then spikes as dependencies allow | Local workspace, type checks, client/server isolation, synthetic composition. App, Art Voice and API. | Foundations shared by all Core. No functionality validated. | TVG-01–04, TVG-11. Enables V-01 and synthetic rehearsals. |
| I1 — Invited identity and voluntary context, after I0 and isolation design | Invited artist and participant can use one identity with scoped roles, a minimal artist profile, and voluntary context management. Identity, Authorization, Gateway. | AV-FR-001, APP-FR-001, NFR-001–002 | TVG-05, TVG-10–11. V-01, V-11–12. |
| I2 — Authorized contribution and browse, after I1 | Register one work and private image, draft through eligible interview assistance, review versions, grant rights by use, publish and browse eligible works. Knowledge, Authorization, Gateway and both interfaces. | AV-FR-002–005, APP-FR-002, ACIE-FR-001, NFR-003 | TVG-05–08, TVG-10. V-01–02, V-04, V-10–11. Check media restore and revocation as first-class paths. |
| I3 — Active discovery and interpretation, after I2 evidence | Select an eligible work, explain the connection, and return a grounded interpretation or safe fallback. ACIE, Gateway and App. | APP-FR-003, APP-FR-007, ACIE-FR-002–003, ACIE-FR-005 | TVG-06–07, TVG-09–10. V-01, V-03–06, V-10, V-13. |
| I4 — One follow-up, after I3 | One useful work-specific text follow-up, authorized and attributed with a bounded fallback when rights or support change. ACIE, Gateway and App. | APP-FR-004, ACIE-FR-004 | TVG-07, TVG-09–11. V-01, V-05, V-10–12. Useful dialogue coverage needs dedicated spike evidence beyond experiment mappings. |
| I5 — Interest feedback, after I2 and integrated after I3–I4 | Eligible availability, explicit confirmation with disclosed purpose and recipient, authorized minimal receipt and withdrawal. Commercial module, Authorization and both interfaces. | AV-FR-006–007, APP-FR-005 | TVG-05, TVG-07, TVG-11. V-01, V-07. V-08 is deferred until an approved process can verify actual transactions. |
| I6 — Integrated verification, after I1–I5 | One complete flow exercised with failure and denial paths. Operational measurements across increments and separately authorized evidence review. | NFR-004 and integrated rerun of 22 Core requirements. | TVG-01–12 as applicable. V-01 and V-09, plus remaining applicable V-series protocols after approval. |

I2 can use simulated output to integrate the flow. A useful, policy-compliant AI-assisted interview still needs evidence. With V-05, test against a separately approved general-purpose AI baseline. V-07 compares commercial intent across approved conditions. Simulated responses or interest from fictional users cannot substantiate competitive differentiation or commercial demand. Approve protocols, materials, sample sizes and quantitative thresholds where applicable. Coverage gaps include empirical cultural quality, launch readiness, provider retention, comparable operating cost and observed commercial conversion. For gaps record unavailable evidence and approval gates rather than marking coverage complete.

APP-FR-006 remains optional. Keep the recipient view or authorized operator queue minimal. Manual follow-up is permitted in principle after approved rules and user authorization. The proof does not authorize contact collection, payments, reservations, orders, advanced B2B, full stakeholder expansion, real-time voice, or advanced multimodal functionality.

## Native iOS readiness milestones

| Stage | Required evidence or decision |
| --- | --- |
| Local development | Compatible Windows tools and workspace. Synthetic flows run locally with a supported test setup. |
| Native device build | Authorized Android and iOS builds execute on physical test devices. Verify the iOS build path initiated from Windows. An authorized cloud build remains conditional. |
| Signed distribution | Verify Apple team membership and permissions, bundle identity, signing custody and rotation, App Store Connect access, service terms and approvals. The founder reports payment of Apple Developer Program membership, which does not establish verification or signing access. |
| TestFlight | Proposed v0.1 channel. Requires technical readiness, authorized signed upload and reviewer/tester workflow as applicable. Confirm account deletion, privacy disclosure, applicable SDK requirements and review obligations before external distribution. |
| Public App Store release | v0.3 target subject to founder authorization, readiness, applicable Apple requirements and review. Verify product behavior, account deletion, privacy submissions and the native binary separately from the beta path. |

EAS Build and EAS Submit remain conditional. Android remains supported. Git commits, pushes and release actions require applicable authorization.

## Adversarial review and stopping conditions

| Concern | Disposition and decision needed |
| --- | --- |
| Premature platform complexity | Keep one deployable backend and in-process modules. Avoid separate privacy, policy and AI services, speculative packages, vectors, graphs and multiple provider integrations. |
| Missing critical capability | Include attribution and permission review, a useful single follow-up, and minimal authorized signal receipt in the core flow. Confirm account deletion and reviewer access before external iOS distribution. |
| Security and privacy weaknesses | Do not use shared caches or pre-signed media delivery as authorization. Check rights at each release and isolate identity/contexts and logging. Validate policy both on happy paths and under races. |
| Requirement conflict risk | AI-assisted interviews and useful free-text dialogue may be infeasible if eligibility removes essential content. A generic fallback does not satisfy those requirements. Escalate with evidence rather than weakening them or AGENTS.md. |
| Hidden provider dependency | Practice export and restore of relationships, rights and media. Review identity portability, App Store credentials and endpoint terms. Keep an adapter switch possible without building a multi-provider platform. |
| Unproven design assumptions | Route Handler limits, SQL policy behavior, media invalidation, topic projection and revocation timing remain hypotheses until spikes run. |
| Cultural differentiation risk | Compare grounded interdisciplinary reasoning to a simple baseline and general-purpose AI. Include unfamiliar results and expert review as applicable. Simulated evidence cannot establish quality. |
| Validation gaps | Local synthetic runs cannot verify native signing, real-provider behavior, participant adoption or commercial conversion. Keep each gap visible in its own gate. |
| iOS distribution risk | Verify actual team permissions and build image compatibility early. Separate device build, signing, TestFlight review and public release. |
| Simplification opportunity | Begin with one suggestion, one follow-up, a few authorized works and a restricted recipient queue. Choose no durable dialogue history and defer artwork saving without reducing any Core requirement. |

No approved decision is superseded by this plan. Open approvals include Application Bootstrap scope, exact dependencies and tooling, authorization and privacy boundary details, platform and provider adoption, Apple and EAS actions, recipient and follow-up rules, execution and validation protocols, and operational limits. Stop after documentation. Begin Application Bootstrap only after separate founder authorization.
