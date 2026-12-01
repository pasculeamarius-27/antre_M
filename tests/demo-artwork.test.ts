import { createServer } from "node:http";
import { apiErrorSchema, demoArtworkSchema } from "@antre/contracts";
import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchDemoArtwork } from "../apps/antre-app/src/demo-artwork-client";
import { GET } from "../apps/art-voice/app/api/v1/demo-artwork/route";
import * as demo from "../apps/art-voice/server/demo-artwork";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("versioned artwork contract", () => {
  it("accepts the server fixture", () => {
    expect(demoArtworkSchema.safeParse(demo.getDemoArtwork()).success).toBe(true);
  });

  it("rejects malformed or unexpected artwork fields", () => {
    const valid = demo.getDemoArtwork();
    expect(demoArtworkSchema.safeParse({
      ...valid,
      artwork: { ...valid.artwork, medium: 123 },
    }).success).toBe(false);
    expect(demoArtworkSchema.safeParse({
      ...valid,
      artwork: { ...valid.artwork, contribution: "server-only context" },
    }).success).toBe(false);
  });

  it("requires the title", () => {
    const valid = demo.getDemoArtwork();
    const { id, artistDisplayName, description, medium } = valid.artwork;
    expect(demoArtworkSchema.safeParse({
      ...valid,
      artwork: { id, artistDisplayName, description, medium },
    }).success).toBe(false);
  });

  it("rejects an unsupported version", () => {
    expect(demoArtworkSchema.safeParse({ ...demo.getDemoArtwork(), contractVersion: "2" }).success).toBe(false);
  });

  it.each([undefined, "generated"])("rejects simulated status %s", (status) => {
    const valid = demo.getDemoArtwork();
    expect(demoArtworkSchema.safeParse({
      ...valid,
      interpretation: { ...valid.interpretation, status },
    }).success).toBe(false);
  });
});

describe("local API", () => {
  it("returns a valid artwork response without caching", async () => {
    const response = GET();
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(demoArtworkSchema.parse(await response.json())).toEqual(demo.getDemoArtwork());
  });

  it("returns a safe error if the server response cannot be generated", async () => {
    vi.spyOn(demo, "getDemoArtwork").mockImplementation(() => {
      throw new Error("internal diagnostic");
    });

    const response = GET();
    const body = apiErrorSchema.parse(await response.json());
    expect(response.status).toBe(500);
    expect(body.error.code).toBe("DEMO_ARTWORK_UNAVAILABLE");
    expect(body.error.message).not.toContain("internal diagnostic");
  });
});

describe("mobile API client", () => {
  const origin = "http://127.0.0.1:3000";

  it.each([
    undefined,
    "https://example.invalid",
    "http://127.0.0.1:3000/other",
    "http://192.168.01.4:3000",
  ])("rejects missing or unsupported origin %s without fetching", async (badOrigin) => {
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    const result = await fetchDemoArtwork(badOrigin, new AbortController().signal);
    expect(result.kind).toBe("not-configured");
    expect(fetch).not.toHaveBeenCalled();
  });

  it("loads and parses the artwork from the Android emulator host", async () => {
    const fetch = vi.fn().mockResolvedValue(GET());
    vi.stubGlobal("fetch", fetch);
    const result = await fetchDemoArtwork("http://10.0.2.2:3000", new AbortController().signal);
    expect(result).toEqual({ kind: "ready", data: demo.getDemoArtwork() });
    expect(fetch).toHaveBeenCalledWith(
      "http://10.0.2.2:3000/api/v1/demo-artwork",
      expect.objectContaining({ redirect: "error" }),
    );
  });

  it("explicitly omits credentials from the synthetic artwork request", async () => {
    const fetch = vi.fn().mockResolvedValue(GET());
    vi.stubGlobal("fetch", fetch);

    const result = await fetchDemoArtwork(origin, new AbortController().signal);

    expect(result.kind).toBe("ready");
    expect(fetch).toHaveBeenCalledExactlyOnceWith(
      `${origin}/api/v1/demo-artwork`,
      expect.objectContaining({ credentials: "omit" }),
    );
  });

  it.each(["<html>Invalid JSON</html>", '{"contractVersion":"2"}'])(
    "classifies an invalid response",
    async (body) => {
      vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(body)));
      const result = await fetchDemoArtwork(origin, new AbortController().signal);
      expect(result.kind).toBe("invalid-response");
    },
  );

  it("reports an unavailable backend on HTTP failure", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 503 })));
    const result = await fetchDemoArtwork(origin, new AbortController().signal);
    expect(result.kind).toBe("unavailable");
  });

  it("allows a fresh request after a network failure", async () => {
    const fetch = vi.fn().mockRejectedValueOnce(new TypeError("network failure")).mockResolvedValueOnce(GET());
    vi.stubGlobal("fetch", fetch);
    expect((await fetchDemoArtwork(origin, new AbortController().signal)).kind).toBe("unavailable");
    expect((await fetchDemoArtwork(origin, new AbortController().signal)).kind).toBe("ready");
  });

  it("times out and aborts a stalled response body", async () => {
    vi.useFakeTimers();
    let requestSignal: AbortSignal | undefined;
    const fetch = vi.fn((_url: string, init: RequestInit) => {
      requestSignal = init.signal ?? undefined;
      return Promise.resolve({ ok: true, text: () => new Promise<string>(() => {}) });
    });
    vi.stubGlobal("fetch", fetch);

    const result = fetchDemoArtwork(origin, new AbortController().signal, 50);
    await vi.advanceTimersByTimeAsync(50);

    expect(await result).toEqual({ kind: "unavailable" });
    expect(requestSignal?.aborted).toBe(true);
  });

  it("aborts the underlying fetch when the caller cancels", async () => {
    const fetch = vi.fn((_url: string, _init: RequestInit) => new Promise<Response>(() => {}));
    vi.stubGlobal("fetch", fetch);
    const controller = new AbortController();

    const result = fetchDemoArtwork(origin, controller.signal);
    const requestSignal = fetch.mock.calls[0][1].signal;
    expect(requestSignal?.aborted).toBe(false);
    controller.abort();

    expect(await result).toEqual({ kind: "unavailable" });
    expect(requestSignal?.aborted).toBe(true);
  });

  it("rejects a redirect without requesting its destination", async () => {
    const destination = vi.fn();
    const server = createServer((request, response) => {
      if (request.url === "/api/v1/demo-artwork") {
        response.writeHead(302, { Location: "/redirected" }).end();
        return;
      }

      destination();
      response.writeHead(200, { "Content-Type": "application/json" })
        .end(JSON.stringify(demo.getDemoArtwork()));
    });

    await new Promise<void>((resolve, reject) => {
      server.once("error", reject);
      server.listen(0, "127.0.0.1", resolve);
    });

    try {
      const address = server.address();
      if (typeof address !== "object" || address === null) throw new Error("No TCP address");
      const result = await fetchDemoArtwork(`http://127.0.0.1:${address.port}`, new AbortController().signal);

      expect(result.kind).toBe("unavailable");
      expect(destination).not.toHaveBeenCalled();
    } finally {
      await new Promise<void>((resolve, reject) => {
        server.close((error) => error ? reject(error) : resolve());
      });
    }
  });
});
