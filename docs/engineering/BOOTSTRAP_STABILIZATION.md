# Bootstrap stabilization

See [Handoff 017 audit remediation](#handoff-017-audit-remediation) for the current acceptance status. The Handoff 015 record below preserves the earlier checkpoints.

## 2026-12-01 — Handoff 015 baseline

- Baseline `HEAD`, `origin/main`, and GitHub `main`: `4602868361649d33c0997f5b76fbcb4afd22879b`. The uncommitted Handoff 013 implementation is the starting point.
- Windows x64, Node.js `24.22.3`, npm `11.19.1`, active npm strategy `hoisted`. Active lockfile SHA-256 `c51ec7d828d4671ad842f3146826a332d4e5da528e304026aeaf58a283166093`.
- `npm.cmd run typecheck` passed in all three workspaces. `npm.cmd test` passed all 18 existing tests. A direct Node module identity check reconfirmed Art Voice React `19.3.1` and `styled-jsx` React `19.3.0`. Isolated server rendering of `StyleRegistry` through the Art Voice renderer reproduced the invalid hook call. BOOT-04 remains FAIL.

## Candidate review — BA-002-A

Candidate directory on the same machine is `$env:TEMP\antre-h015-shallow-3pTcBF`. npm produced its root lockfile from the four original manifests and an `.npmrc` containing only `install-strategy=shallow`. The command was `npm.cmd install --package-lock-only --ignore-scripts --no-audit --no-fund`. Candidate SHA-256 is `1d0185ba0372f06df42c2a5feaafe8685f2cbaffb737165a5ad76201770550d0`. The candidate had no `node_modules` at the A3 review.

| Review item | Finding |
|---|---|
| Approved versions and workspace links | The four manifests are unchanged, the three relative workspace links remain present, and `styled-jsx` stays at `5.1.6`. |
| Expected React resolution | npm Arborist's virtual tree resolves Art Voice, Next.js, React DOM, and styled-jsx to `apps/art-voice/node_modules/react` at `19.3.1`. Antre App, Expo, and React Native resolve `apps/antre-app/node_modules/react` at `19.3.0`. These paths are predictions from the lockfile. Runtime module identity and the renderer still need validation after installation. |
| Placement and size | External package entries rose from 562 to 592. Comparing by package and version matched 545 relocated occurrences and eight unchanged occurrences, with 39 additional and nine fewer occurrences. Some platform-specific copies are skipped on Windows. The number of installed copies and disk usage need measurement. |
| Resolved version changes | No new package-version pairs appeared. The Expo CLI's `bplist-parser` edge changed from `0.3.2` to the already present `0.3.1`, satisfying its `^0.3.1` range and sharing the exact `0.3.1` required by `simple-plist`. Both parsers export `parseBuffer`, which is what the CLI uses. The removed copy added a separate synchronous file helper and an equivalent rearrangement of the size-limit throw. The CLI's inspected callers are local Apple tooling, outside the Windows Expo Go QR flow. |
| Peer changes | The virtual graph reports no invalid dependency edges. `styled-jsx` now points at the web React peer. Next.js no longer sees the optional `babel-plugin-react-compiler` from the Expo tree, and Vite no longer sees the optional `terser` from that tree. Antre does not enable Next.js React Compiler or configure Vite to use Terser. Validate Next.js, Vitest, and Metro against the installed graph. |
| Registry, integrity, and scripts | Every external tarball uses the official npm registry and has SHA-512 integrity metadata. These fields, dependency declarations, and peer metadata match the baseline for package versions present in both locks. The only entry marked as having an install script is still optional macOS `fsevents@2.3.3`. Install with scripts disabled. |
| Advisories | The npm bulk advisory check covered the same 498 public package names for both locks and returned the same moderate minimatch advisory. |

## Isolated installation and validation — BA-002-A4

The founder approved A3 on 2026-12-01 for the exact candidate SHA-256 above and installation exclusively in the isolated directory. The working directory, effective `shallow` strategy, npm registry, Node/npm versions, empty candidate dependency state, and lockfile hash were verified before executing:

```powershell
npm.cmd ci --ignore-scripts --no-audit --no-fund
```

The command installed 516 packages. The lockfile retained the approved SHA-256, and `npm.cmd ls --all --json` reported no problems. The four manifests matched the active workspace byte for byte. Sixteen allowlisted source, configuration, and test files were copied from the active workspace and verified byte for byte for candidate testing.

| Candidate check | Observed result |
|---|---|
| React instance identity | Art Voice, Next.js, React DOM, and styled-jsx loaded the same React `19.3.1` module object. Antre App, Expo, React Native, and the Fabric renderer resolved the same mobile React `19.3.0` module object. The web and mobile objects were distinct. |
| StyleRegistry regression | The same isolated server render reproduced the invalid hook call on the active `hoisted` baseline and returned `<span>Synthetic</span>` with the candidate. |
| TypeScript and existing suite | `npm.cmd run typecheck` passed in Antre App, Art Voice, and contracts. `npm.cmd test` passed all 18 tests. The contracts package declares only Zod as a runtime dependency. |
| Optional dependencies | Actual package-context resolution confirmed that Next.js no longer sees Expo's optional `babel-plugin-react-compiler` and Vite no longer sees Expo's optional `terser`. The default Next.js build, Vitest suite, and both Metro build and development paths passed. Opt-in React Compiler and Vite Terser configurations were outside these checks. |
| `bplist-parser` | Actual Expo CLI resolution was `0.3.1` on the candidate and `0.3.2` on the baseline. Both parsed the same synthetic binary plist through Expo CLI's `parsePlistBuffer` and rejected a truncated fixture. Inspection of the two cached npm archives found that `0.3.2` adds `parseFileSync`, which the checked CLI path does not call, and rearranges the same size-limit throw. The targeted npm advisory query reported no matched advisories for either parser version. This is coverage of the exercised CLI path and known advisories, with native Apple tooling still untested. |
| Art Voice build and local HTTP | `npm.cmd exec --offline --no -- next build` succeeded. The candidate built and served the page, its seven referenced assets, and the API over loopback. The API returned HTTP 200 and a validated v1 contract. The actual mobile HTTP client handled success, invalid JSON, a rejected redirect, and a stopped server in the local probe. Automated browser access was unavailable. Visual rendering, hydration, and browser console inspection remain open. |
| Android and iOS JavaScript | `npm.cmd exec --offline --no -- expo export --platform all --no-bytecode --output-dir dist` exported both platforms. Both exports contained client validation and the simulated label and excluded the fixture and Next.js server code. Metro served both SDK `58.0.0` manifests and both development bundles with HTTP 200. Offline manifest asset resolution logged an abort warning, also observed on the baseline. No physical-device behavior is attributed to these checks. |
| Expo CLI and QR | The mobile workspace command resolved installed Expo CLI `58.1.22`. Its help confirmed the relevant `start`, `export`, and browser-login options. The local QR renderer was resolved from that CLI's actual package location and encoded a loopback Expo Go URL. No online Expo authentication or private LAN exposure was used. |

Temporary verification scripts are `$env:TEMP\antre-h015-review-Q8vzgb\a4-check.cjs` and `a4-runtime.cjs` in the same directory. The candidate's test listeners on ports 3100 and 8181 were stopped and confirmed closed. The pre-existing active listeners remained on loopback. The active workspace still reports `hoisted`, has no project `.npmrc`, and retains the original root and installed lockfile hashes. Its installed lockfile SHA-256 before and after the candidate work was `2854f03348de4240a5a54e2d45079b563cfa5f91b565c03bd25afe0429d96c76`.

The isolated runtime evidence satisfied BOOT-04 for the candidate and was the basis for the separate promotion approval recorded below. The baseline lockfile backup is `$env:TEMP\antre-h015-review-Q8vzgb\baseline-package-lock.json` and has the baseline SHA-256. To roll back the promotion, restore that reviewed lockfile and the previous npm configuration, then use an authorized locked installation.

## Active-workspace promotion — BA-002-A

The founder separately approved promotion into the active workspace on 2026-12-01, with the same candidate SHA-256 and `npm.cmd ci --ignore-scripts --no-audit --no-fund`. Before promotion, the active root lockfile and rollback copy matched the approved baseline SHA-256, the candidate lockfile matched the newly approved SHA-256, the candidate `.npmrc` contained only `install-strategy=shallow`, and the four manifests matched byte for byte. The two existing Antre loopback services were stopped and their listener ports were confirmed free.

Only `.npmrc` and `package-lock.json` were promoted. With npm `11.19.1`, the official npm registry, and effective `shallow` strategy confirmed, the approved command installed 516 packages in the active workspace. Post-install SHA-256 was `1d0185ba0372f06df42c2a5feaafe8685f2cbaffb737165a5ad76201770550d0`. The held baseline lockfile remains available in the temporary review directory, and the original project configuration had no `.npmrc`. This active-workspace checkpoint supersedes the earlier candidate-only installation approval.

### Active validation and permanent regressions — BA-002-A/B

- `npm.cmd ls --all --json` reported no problems. Running `a4-check.cjs` against the active workspace confirmed actual React object identity, with web React `19.3.1` shared by Art Voice, Next.js, React DOM, and styled-jsx. Mobile React `19.3.0` is shared by Antre App, Expo, React Native, and Fabric. The web and mobile module objects are distinct. The web renderer returned `<span>Synthetic</span>` from `StyleRegistry`.
- `npm.cmd run typecheck` passed in all three workspaces before and after the regression additions. `npm.cmd test` went from 18 passing tests to 24 passing tests across three files. The additions cover web and mobile React identity, StyleRegistry rendering, the screen's cleanup callback and late result handling, cancellation of the underlying request, and redirect destination isolation. Invalid-response, timeout, retry, and contract checks remain covered. The screen test exercises the effect cleanup in Node with React Native components mocked.
- `npm.cmd exec --workspace=@antre/art-voice --offline --no -- next build` succeeded. The build served Art Voice, seven referenced assets, and the version 1 API on loopback with HTTP 200. The real mobile HTTP client, executed in Node, classified a valid API response, invalid JSON, a redirect, and an unavailable backend. The default Next.js, Vitest, and Metro paths worked with the optional React Compiler and Vite Terser peers outside their app contexts.
- `npm.cmd exec --offline --no -- expo export --platform all --no-bytecode --output-dir dist/handoff-015-active` from the mobile workspace generated both Android and iOS JavaScript bundles. Both contained the simulation and public client markers and excluded the fictional fixture and Next.js server code. Metro served both SDK `58.0.0` manifests and development bundles with HTTP 200. The known offline manifest asset warning was also observed. The active Expo CLI `58.1.22` parsed the binary plist fixture with `bplist-parser@0.3.1`, rejected the truncated fixture, and generated a local QR using resolution from its actual mobile workspace package context.

### Browser and private LAN checkpoints — BA-002-E/F/G

The browser control host was unavailable. The Windows automation fallback then stopped because it could not establish the Edge window URL with sufficient confidence. The earlier baseline dev-server log recorded a browser-added attribute in a hydration warning on the root HTML element. A clean browser profile is needed to evaluate hydration, console output, and network activity. Leave the validated build available on loopback port 3100 for the founder's manual check. Capture the page, the browser console after reload, and the relevant network status with unrelated browser content excluded. HTTP checks are recorded independently from the pending browser evidence.

The Windows Wi-Fi interface had a private IPv4 address. The agent shell could not confirm the Windows network profile at this checkpoint. BA-002-E covered scoped temporary LAN exposure. The temporary `metro-lan-relay.cjs` in the review directory accepted a selected local IPv4 bind address and one permitted peer IPv4 address and forwarded port 8281 to loopback Metro on port 8181. A loopback-only rehearsal used Expo's `EXPO_PACKAGER_PROXY_URL` and served the iOS SDK 58.0.0 manifest and its advertised bundle with HTTP 200. The initial plan proposed binding Art Voice directly to the approved Wi-Fi address. The subsequent phone session used a source-restricted TCP relay with Art Voice itself on loopback, as recorded below.

At the end of the promotion checkpoint, the loopback rehearsal listeners on ports 8181 and 8281 were stopped and confirmed closed. Art Voice remained available only on loopback port 3100 for manual browser evidence.

### Expo authentication and network confirmation — 2026-12-01

The founder approved online authentication through the installed official Expo CLI exclusively for BOOT-11, verification that CLI and Expo Go use the same account, and the scoped physical iPhone test. The installed CLI help confirmed `expo login --browser` and `expo whoami`. The founder was given the browser flow and the local account comparison steps. Keep credentials, account names, and tokens in the official flow and out of the conversation and this record. Account matching is pending founder confirmation.

The current Wi-Fi adapter had a private IPv4 address. A read-only `netsh advfirewall show currentprofile state` reported the Windows Private profile with its firewall on. No firewall setting changed. The founder must confirm the same trusted Wi-Fi on the iPhone. The selected phone IPv4 will be entered into a temporary local input file to scope both relays to that one source. The tool will validate the selected Wi-Fi binding and the shared subnet immediately before startup. Services remain on loopback until account and network prerequisites are confirmed.

For the physical run, Art Voice and Metro were kept on loopback. The temporary `boot11-relay.cjs` helper forwarded the Art Voice and Metro TCP ports on the verified private Wi-Fi interface to loopback, allowing only the selected phone source. The Art Voice listener forwarded the entire port, including the page and static assets, with no HTTP route-level filter. A loopback rehearsal returned HTTP 200 and the same v1 synthetic API response, and its test listener was stopped afterwards. The run used `CI=1` to suppress Expo development-session registration and generated the QR with the installed Expo CLI.

The integrated browser host again reported that it was unavailable. Art Voice responded with HTTP 200 on loopback. The founder was asked to open the existing server in a clean browser window and confirm the page, hydration and console status, and failed requests. Actual browser evidence is pending.

## Temporary advisory acceptance — BA-002-C

`GHSA-g3hv-75wg-m249` / `CVE-2026-118764` is moderate. Both lockfiles resolve `expo@58.1.0 -> @expo/fingerprint@0.22.0 -> minimatch@10.2.6`. The advisory affects versions `>=7.0.0 <11.0.1`. The affected path in the installed minimatch requires attacker-controlled glob patterns and `optimizationLevel >= 2`. Expo fingerprinting uses level 1 by default and its configuration does not expose that option. The app and its API accept no glob patterns in the synthetic flow. Candidate relocation does not change these dependency versions or their peer metadata. Confirm the tree after installation.

BA-002-C accepts the residual availability risk temporarily for the local synthetic bootstrap and its approved private LAN test. The active package context resolved the same dependency chain. The npm advisory reassessment covered 498 public package names and returned the same moderate minimatch advisory. Keep fingerprinting inputs and configuration controlled. Reassess at the earliest of SPIKE-001 completion, native distribution or TestFlight, introduction of relevant untrusted input, expansion beyond the synthetic bootstrap, availability of a compatible remediation, or any material exposure change. [Vendor advisory](https://github.com/advisories/GHSA-g3hv-75wg-m249)

### H037 reassessment and SDFA-001-A

Handoff 037 recorded matching locked and installed versions for `expo@58.1.0` → `@expo/fingerprint@0.22.0` → `minimatch@10.2.6`. The relevant local fingerprinting call sites used optimization level 1 by default. H037 established no compatible stable remediation within the verified Expo SDK direction. The technical risk remains open.

[SDFA-001-A](GOVERNANCE_REGISTER.md#h038--secure-data-preparation-decisions) provides a bounded founder risk acceptance for the isolated synthetic SQL prototype after final P1 acceptance, subject to separate execution approval and without Expo fingerprinting. Its scope ends at prototype completion or the earliest applicable reconsideration trigger above, including the existing acceptance boundaries. This decision provides no technical closure or automatic extension of BA-002-C.

## Hermes deferral — BA-002-D

Handoff 013 verified the Android JavaScript development bundle and a JavaScript export with `--no-bytecode`. Bytecode generation failed with `hermesc.exe: permission denied`. Handoff 014 reproduced the refusal with `-version`, verified the executable against the installed package's locked tarball, and left the execution restriction's source unresolved. BA-002-D defers further diagnostics to SPIKE-001. The promoted workspace verified iOS and Android JavaScript bundles. Native build, bytecode, signing, and distribution evidence remain separate.

## Private LAN session ready — BOOT-11

The founder confirmed the same Expo account on the CLI and Expo Go, confirmed the shared Wi-Fi, and entered the phone IPv4 locally. Before exposing the services, confirmed the current private Wi-Fi IPv4, validated the phone belongs to the same subnet, and reconfirmed the Windows Private profile and enabled firewall. The local API returned the synthetic v1 response. Expo initially returned a certificate trust error and served the authenticated iOS manifest after restarting Node with `--use-system-ca`. Certificate verification remained enabled. The installed CLI advertised the expected private Metro URL, and the iOS development bundle returned HTTP 200 with the expected API origin.

Art Voice and Metro remained on loopback. Temporary API and Metro relays listened only on the current Wi-Fi IPv4 and allowed only the selected phone source. A connection from the laptop's Wi-Fi address was rejected on both relays. The relays have a 15-minute timeout. A QR code was generated locally through the installed Expo CLI QR encoder and shared with the founder. End-to-end connectivity and app rendering on the phone require the founder's scan and evidence. The unavailable and recovery checks and post-test cleanup remain pending. No firewall or router settings changed.

### Physical iPhone evidence

The founder reported seeing **After the Last Train** and **Simulated ACIE interpretation** on the authorized iPhone in Expo Go. This confirmed IOS-BOOT-01 through IOS-BOOT-04 and satisfied BOOT-11. The evidence is the founder's direct observation. For the failure check, stopped only the phone's LAN API relay and verified its Wi-Fi listener was gone. Art Voice still responded on loopback and Metro stayed available to the phone. At interruption, IOS-BOOT-05 through IOS-BOOT-07 and LAN cleanup were open.

## Handoff 015 checkpoint recovery — 2026-12-01

At resumption, local `HEAD` and `origin/main` both pointed to `4602868361649d33c0997f5b76fbcb4afd22879b`. The original stabilization changes remained in the working tree and the index had no staged changes. The active root lockfile matched the approved BA-002-A SHA-256, the effective npm strategy was `shallow`, and `npm.cmd ls --all --json` reported no problems. Reran all three workspace typechecks, all 24 tests, and the active React identity and `StyleRegistry` checks successfully. Both existing mobile JavaScript exports still contain the API client and simulated label and exclude the fictional artwork and server-only contribution markers.

At the initial listener audit, Art Voice, Metro, and both temporary test relays had no listener on their session ports. Windows `portproxy` showed no entries. The old phone address input was still present locally. The last reliable device checkpoint was the founder's successful rendering in Expo Go and the recorded interruption of the phone's API relay. The prior session produced no observed unavailable screen or recovery evidence. The absence of Metro at resumption did not verify how the previous run ended.

Restarted the existing Art Voice build on loopback port 3100 using the installed dependencies. The page, its seven referenced assets, and the v1 API returned HTTP 200. The API response passed schema validation and retained `Cache-Control: no-store`. The real mobile client running in Node again classified success, invalid JSON, a rejected redirect, and an unavailable backend. The browser automation host was unavailable. The founder completed the Guest-window check and reported that the page rendered with no console or hydration errors and no failed or external requests in the Network panel. This evidence is the founder's direct observation of the built server. An earlier development-profile warning remains historical evidence and was outside this browser run.

Windows reported the Private firewall profile active and enabled with the default inbound policy set to block. Reconfirmed one active private Wi-Fi IPv4 and the founder confirmed the shared trusted Wi-Fi and local phone input. Metro restarted on loopback port 8181. The iOS manifest returned HTTP 200 for SDK `58.0.0` and advertised port 8281. The existing time-limited, phone-IP-filtered Metro relay bound only to the selected Wi-Fi IPv4, and a request from the laptop's Wi-Fi source was disconnected without a response. The Art Voice API remained on loopback and had no LAN listener during the unavailable test setup. No firewall or router settings changed.

After reopening Antre in Expo Go with only the Metro relay in place, the founder reported **Artwork unavailable** and **Try again** on the physical iPhone. The Art Voice API still returned HTTP 200 locally and Metro remained running. The founder later confirmed that the first tap on **Try again** occurred after the relays had been closed. The initial LAN shutdown was verified, and the temporary phone address input was removed.

For the recovery retest, the founder refreshed the local phone address input. Rechecked the Private firewall profile, the restricted relay bindings, the SDK 58.0.0 iOS manifest, and the current API origin in the served iOS bundle. A locally generated QR matched the original QR byte for byte. Restored both time-limited relays within the original phone-only scope. With both listeners active, the founder pressed **Try again** on the open unavailable screen and confirmed that **After the Last Train** and **Simulated ACIE interpretation** reappeared. Requests from the laptop's Wi-Fi source were rejected by both relays during this run. This completed IOS-BOOT-05 and IOS-BOOT-06. The available logs leave IOS-BOOT-07 inconclusive.

### Final LAN cleanup

Stopped both relays, Metro, and the Art Voice process started for this handoff. Confirmed no TCP listeners on ports 3000, 3100, 8081, 8181, or 8281 and no Windows `portproxy` entries. Removed the temporary phone address input and the QR generated for the resumed session. The Windows Private firewall remained on with the same default inbound policy. The firewall and router configuration were left untouched.

## Handoff 015 final BOOT status

Handoff 015 reported all 15 BOOT criteria as passing. Handoff 016 reopened BOOT-14 for mobile credential isolation. The browser and physical iPhone observations are founder-reported. The browser run covers the built server in a Guest window. Metro logged a manifest asset cache permission warning and a request timeout during the recovery session. The source of that timeout was unconfirmed, and the founder subsequently confirmed the successful retry. Hermes bytecode remains deferred under BA-002-D. Android evidence covers JavaScript bundles. Native builds, signing, distribution, and production are outside this validation.

| Criterion | Status | Scope |
|---|---|---|
| BOOT-01 | PASS | Exact direct versions preserved. |
| BOOT-02 | PASS | Promoted lockfile matches the reviewed SHA-256. |
| BOOT-03 | PASS | Approved active installation completed. |
| BOOT-04 | PASS | Runtime module identity and StyleRegistry render verified in the active workspace. |
| BOOT-05 | PASS | Three workspace TypeScript checks passed. |
| BOOT-06 | PASS | 24 tests passed. |
| BOOT-07 | PASS | Built Art Voice server started on loopback. |
| BOOT-08 | PASS | HTTP content and assets verified. The founder completed the clean Guest-window rendering, console, hydration, and network checks. |
| BOOT-09 | PASS | API delivered a valid version 1 contract. |
| BOOT-10 | PASS | Android and iOS JavaScript checked. Hermes bytecode remains deferred. |
| BOOT-11 | PASS | Founder observed the API-backed fictional artwork and simulated ACIE label on the authorized physical iPhone. |
| BOOT-12 | PASS | Client and screen checks passed. The founder confirmed the unavailable state and successful recovery via **Try again** on the physical iPhone. |
| BOOT-13 | PASS | Simulated ACIE label in HTML and both mobile bundles. |
| BOOT-14 | PASS | Both mobile bundles excluded the fixture and server code. |
| BOOT-15 | PASS | Testing followed the approved synthetic scope and phone-only LAN restrictions. Final LAN cleanup verified. |

## Handoff 017 audit remediation

**Status — READY FOR FINAL AUDIT.** The current BOOT criteria pass within the approved synthetic bootstrap scope. The founder accepted the separate IOS-BOOT-07 evidence limitation on 2026-12-01 for submission to final audit. IOS-BOOT-07 remains BLOCKED.

| Finding | Status | Evidence |
|---|---|---|
| F-001 — Mobile request credential isolation | PASS | The artwork request explicitly sets `credentials: "omit"`. The installed Expo SDK 58 transport forwards this option. iOS disables cookie handling for `omit` and Android selects `CookieJar.NO_COOKIES`. The focused regression checks the option passed by the real client. |
| F-002 — Safe development network default | PASS | `npm.cmd run dev --workspace=@antre/antre-app` now starts Expo with `--localhost`. Windows `netstat` showed a single listener at `127.0.0.1:8081` for the standard command, and Metro's loopback status endpoint responded. README documents temporary approved forwarding while both application services stay on loopback. |
| F-003 — IOS-BOOT-07 evidence accuracy | PASS | The record now distinguishes the completed IOS-BOOT-01 through IOS-BOOT-06 observations from the inconclusive runtime stability check. The original warning identifies a permission error creating the Metro manifest asset cache directory. The cause of the access denial and the source of the separate request timeout cannot be established from the available log messages. The founder accepted this limitation for final audit. |
| F-004 — Network documentation accuracy | PASS | The Handoff 015 record now identifies the original Art Voice relay as source-restricted TCP forwarding of the entire loopback port and preserves the earlier proposed binding as historical context. |

### Native cookie test and cleanup

The founder approved a separate, phone-only private LAN test and confirmed that Expo Go had used the local API origin only for synthetic demos without authenticated sessions there. The throwaway project used the installed Expo SDK 58 runtime and imported the production `fetchDemoArtwork` function. A loopback-only synthetic HTTP fixture served the same validated artwork payload as Art Voice and kept test state in memory. The test did not require a change to the application entry point or API route.

The offline manifest triggered the Expo Go account gate. The successful run used the existing official Expo CLI session with the system CA and certificate verification enabled. The native test verified Expo's built-in fetch transport. The server observed the exact short-lived synthetic cookie with `include`. It observed no `Cookie` header on the production client request with `omit` and returned the valid v1 fixture. The founder observed the PASS screen in Expo Go and the server sent expiry for the synthetic cookie. The diagnostic retained only outcome flags. Android evidence covers installed transport source and the JavaScript bundle.

During the authorized phone test, Windows showed loopback listeners and only the two approved source-restricted Wi-Fi listeners. Requests from the laptop's Wi-Fi source were rejected by both relays. Stopped the probe fixture and relays, Metro, and Art Voice. Verified all session ports closed, an empty Windows `portproxy` list, and the Private firewall active with inbound blocking. Removed the temporary phone input, QR, and ignored probe project.

### Regression and BOOT status

- All three workspace TypeScript checks and 25 tests passed. Web and mobile React module identities and the `StyleRegistry` render were reproduced independently.
- Art Voice started on loopback. The API returned HTTP 200, contract version `1`, `Cache-Control: no-store`, and a simulated interpretation. The existing suite also verified strict contract and safe API failure behavior.
- Offline JavaScript exports for iOS and Android both contained `credentials: "omit"`, redirect rejection, and the simulated label. Both excluded the artwork fixture and inspected server markers. No Hermes bytecode was generated under BA-002-D.
- The approved root lockfile retained SHA-256 `1d0185ba0372f06df42c2a5feaafe8685f2cbaffb737165a5ad76201770550d0`. The effective strategy remained `shallow`. BA-002-C still applies to the documented minimatch path and reassessment conditions. BOOT-11 and visual browser evidence retain their Handoff 015 scope.

BOOT-01 through BOOT-13 and BOOT-15 are PASS. BOOT-14 is PASS for the synthetic bootstrap with the credential test above. The separate IOS-BOOT-07 stability check remains BLOCKED with the founder's recorded acceptance of that limitation for final audit.

## Handoff 019 bootstrap closure

The F-003 documentation condition from Handoff 018 is closed. [SPIKE-001 — Native Foundation](../IMPLEMENTATION_PLAN.md#spike-001--native-foundation) explicitly schedules investigation of the Metro manifest asset cache failure and the physical iPhone timeout, and requires native runtime evidence. IOS-BOOT-07 remains BLOCKED under the accepted evidence limitation. The BOOT-01 through BOOT-15 results and the BA-002-C and BA-002-D obligations continue to apply within their recorded scope.

Handoff 018 confirmed that the Expo account identifier from the initial diagnostic persisted in local Codex transcripts. Its review found no copy in the proposed commit files and no authentication secret in the diagnostic records inspected. Redacting sensitive values before diagnostic output is captured is a candidate improvement for the future EG-001 and EG-002 consolidation.
