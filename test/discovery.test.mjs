import { getDiscoveryExtensions } from "../bin/discovery.mjs";
import assert from "assert";

describe("Discovery Extension Registration", () => {
  it("should register /discover endpoint", () => {
    const extensions = getDiscoveryExtensions();
    const found = extensions.find((e) => e.path === "/discover");
    assert.ok(found, "Discovery extension for /discover should be registered");
    assert.strictEqual(found.method, "GET|POST");
  });
});