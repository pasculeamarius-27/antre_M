import { expect, it, vi } from "vitest";
import { App } from "./App";
import type { ArtworkResult } from "./demo-artwork-client";

const mocks = vi.hoisted(() => ({
  useEffect: vi.fn<typeof import("react").useEffect>(),
  setState: vi.fn(),
  fetchDemoArtwork: vi.fn<typeof import("./demo-artwork-client").fetchDemoArtwork>(),
}));

vi.mock("react", async (importOriginal) => ({
  ...await importOriginal<typeof import("react")>(),
  useEffect: mocks.useEffect,
  useState: (initial: unknown) => [initial, mocks.setState],
}));

vi.mock("react-native", () => ({
  ActivityIndicator: "ActivityIndicator",
  Platform: { OS: "ios" },
  Pressable: "Pressable",
  ScrollView: "ScrollView",
  StatusBar: "StatusBar",
  StyleSheet: { create: (styles: unknown) => styles },
  Text: "Text",
  View: "View",
}));

vi.mock("./demo-artwork-client", () => ({
  fetchDemoArtwork: mocks.fetchDemoArtwork,
}));

it("aborts the screen request on effect cleanup and ignores a late result", async () => {
  const request = Promise.withResolvers<ArtworkResult>();
  mocks.fetchDemoArtwork.mockReturnValue(request.promise);

  App();
  const cleanup = mocks.useEffect.mock.calls[0][0]();
  const [, signal] = mocks.fetchDemoArtwork.mock.calls[0];
  if (typeof cleanup !== "function") throw new Error("The screen did not register a cleanup");

  expect(signal.aborted).toBe(false);
  cleanup();
  expect(signal.aborted).toBe(true);

  request.resolve({ kind: "unavailable" });
  await request.promise;
  expect(mocks.setState).not.toHaveBeenCalled();
});
