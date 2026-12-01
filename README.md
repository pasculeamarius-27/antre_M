# Antre

The local bootstrap contains Antre Art Voice, Antre App and a shared JSON contract. The demo uses one fictional artwork and a simulated ACIE interpretation.

## Local checks and startup

Use Node.js 24.22.3 and npm 11.19.1 from the repository root. Once the founder has approved the reviewed lockfile for installation, run the following in PowerShell.

```powershell
npm.cmd ci --ignore-scripts --no-audit --no-fund
$env:NEXT_TELEMETRY_DISABLED = '1'
npm.cmd run typecheck
npm.cmd test
npm.cmd run dev --workspace=@antre/art-voice
```

Art Voice uses [http://127.0.0.1:3000](http://127.0.0.1:3000/). The API is at [http://127.0.0.1:3000/api/v1/demo-artwork](http://127.0.0.1:3000/api/v1/demo-artwork). In a second terminal, start Metro with the workspace development command. It binds to loopback by default.

```powershell
$env:EXPO_NO_TELEMETRY = '1'
$env:EXPO_OFFLINE = '1'
$env:EXPO_UNSTABLE_HEADLESS = '1'
$env:EXPO_NO_DEPENDENCY_VALIDATION = '0'
$env:EXPO_NO_NEW_ARCH_COMPAT_CHECK = '0'
npm.cmd run dev --workspace=@antre/antre-app
```

To check the Android JavaScript bundle, run this from `apps/antre-app` with the same Expo environment variables.

```powershell
npm.cmd exec --offline --no -- expo export --platform android --no-bytecode --output-dir dist
```

## Mobile device test

Use an authorized device or emulator with an Expo Go runtime that supports SDK 58. A compatible native development build requires its own setup and approval when Expo Go is unavailable. Restart Metro after changing the public `EXPO_PUBLIC_API_ORIGIN` value. It contains only the local API address.

- **Android emulator.** Set `$env:EXPO_PUBLIC_API_ORIGIN = 'http://10.0.2.2:3000'` before starting Metro. Open the installed app runtime on the authorized emulator.
- **Android USB.** Once authorized, run `adb reverse tcp:3000 tcp:3000` and `adb reverse tcp:8081 tcp:8081`. Set `$env:EXPO_PUBLIC_API_ORIGIN = 'http://127.0.0.1:3000'` before starting Metro on port 8081.
- **iPhone.** Obtain separate approval for temporary private LAN access. Keep Metro and Art Voice on loopback and use the approved, source-restricted forwarding for the test device. Set `EXPO_PUBLIC_API_ORIGIN` to the approved temporary API relay address. The workspace command already sets `--localhost`. Use that single host mode with the scoped relay.

On the device, check that the artwork appears. Interrupt only the device's API access to verify the unavailable state, then restore access and verify recovery with **Try again**. Keep Metro running during the failure check.
