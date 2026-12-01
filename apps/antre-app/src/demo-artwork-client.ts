import { demoArtworkSchema, type DemoArtwork } from "@antre/contracts";

export type ArtworkResult =
  | { kind: "ready"; data: DemoArtwork }
  | { kind: "not-configured" }
  | { kind: "invalid-response" }
  | { kind: "unavailable" };

function getLocalEndpoint(origin: string | undefined): string | undefined {
  if (!origin) return;

  const match = /^http:\/\/(localhost|\d{1,3}(?:\.\d{1,3}){3})(?::([1-9]\d{0,4}))?\/?$/.exec(origin);
  if (!match) return;

  const [, host, port] = match;
  if (port && Number(port) > 65_535) return;

  if (host !== "localhost" && host !== "127.0.0.1") {
    const octets = host.split(".");
    if (octets.some((octet) => String(Number(octet)) !== octet || Number(octet) > 255)) return;

    // Include the Android emulator alias and private IPv4 LANs used in approved tests.
    const [first, second] = octets.map(Number);
    const isPrivate = first === 10 ||
      (first === 172 && second >= 16 && second <= 31) ||
      (first === 192 && second === 168);
    if (!isPrivate) return;
  }

  return `http://${host}${port ? `:${port}` : ""}/api/v1/demo-artwork`;
}

async function requestArtwork(endpoint: string, signal: AbortSignal): Promise<ArtworkResult> {
  const response = await fetch(endpoint, {
    signal,
    credentials: "omit",
    redirect: "error",
    headers: { Accept: "application/json" },
  });
  if (!response.ok) return { kind: "unavailable" };

  const body = await response.text();
  let payload: unknown;
  try {
    payload = JSON.parse(body);
  } catch {
    return { kind: "invalid-response" };
  }

  const result = demoArtworkSchema.safeParse(payload);
  return result.success
    ? { kind: "ready", data: result.data }
    : { kind: "invalid-response" };
}

export async function fetchDemoArtwork(
  origin: string | undefined,
  signal: AbortSignal,
  timeoutMs = 5_000,
): Promise<ArtworkResult> {
  const endpoint = getLocalEndpoint(origin);
  if (!endpoint) return { kind: "not-configured" };
  if (signal.aborted) return { kind: "unavailable" };

  const controller = new AbortController();
  let timeout: ReturnType<typeof setTimeout> | undefined;
  let onAbort: (() => void) | undefined;

  const unavailable = new Promise<ArtworkResult>((resolve) => {
    onAbort = () => {
      resolve({ kind: "unavailable" });
      controller.abort();
    };
    signal.addEventListener("abort", onAbort, { once: true });
    timeout = setTimeout(onAbort, timeoutMs);
  });

  try {
    return await Promise.race([requestArtwork(endpoint, controller.signal), unavailable]);
  } catch {
    return { kind: "unavailable" };
  } finally {
    clearTimeout(timeout);
    if (onAbort) signal.removeEventListener("abort", onAbort);
  }
}
