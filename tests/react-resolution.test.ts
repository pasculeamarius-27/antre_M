import { createRequire } from "node:module";
import { expect, it } from "vitest";

const web = createRequire(new URL("../apps/art-voice/package.json", import.meta.url));
const mobile = createRequire(new URL("../apps/antre-app/package.json", import.meta.url));

it("shares the web React instance with Next.js, React DOM, and styled-jsx", () => {
  const next = createRequire(web.resolve("next/package.json"));
  const reactDom = createRequire(web.resolve("react-dom/package.json"));
  const styledJsx = createRequire(next.resolve("styled-jsx/package.json"));
  const react = web("react");

  expect(next("react")).toBe(react);
  expect(reactDom("react")).toBe(react);
  expect(styledJsx("react")).toBe(react);
});

it("renders StyleRegistry through the web renderer", () => {
  const next = createRequire(web.resolve("next/package.json"));
  const { StyleRegistry } = next("styled-jsx");
  const { renderToString } = web("react-dom/server");
  const { createElement } = web("react");

  const view = createElement(StyleRegistry, null, createElement("span", null, "Synthetic"));

  expect(renderToString(view)).toBe("<span>Synthetic</span>");
});

it("shares the mobile React instance with Expo, React Native, and Fabric", () => {
  const expo = createRequire(mobile.resolve("expo/package.json"));
  const reactNative = createRequire(mobile.resolve("react-native/package.json"));
  // Resolve from the renderer's location without loading native bindings in Node.
  const fabric = createRequire(
    reactNative.resolve("./Libraries/Renderer/implementations/ReactFabric-dev.js"),
  );
  const react = mobile("react");

  expect(expo("react")).toBe(react);
  expect(reactNative("react")).toBe(react);
  expect(fabric("react")).toBe(react);
});
