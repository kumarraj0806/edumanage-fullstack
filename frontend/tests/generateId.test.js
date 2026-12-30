
import test from "node:test";
import assert from "node:assert/strict";

import { generateId } from "../src/utils/generateId.js";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

test("Generates a string ID", () => {
  assert.equal(typeof generateId(), "string");
});

test("Generates a 36-character ID", () => {
  assert.equal(generateId().length, 36);
});

test("Generates a valid version 4 UUID", () => {
  assert.match(generateId(), UUID_PATTERN);
});

test("Generates different IDs on consecutive calls", () => {
  assert.notEqual(generateId(), generateId());
});

test("Generates 1000 distinct IDs", () => {
  const ids = new Set(
    Array.from({ length: 1000 }, () => generateId())
  );

  assert.equal(ids.size, 1000);
});

test("Generates a valid UUID without randomUUID", (t) => {
  t.mock.method(
    globalThis.crypto,
    "randomUUID",
    undefinedFallback
  );

  function undefinedFallback() {
    throw new Error("Native UUID should not be called");
  }

  const originalDescriptor =
    Object.getOwnPropertyDescriptor(
      globalThis.crypto,
      "randomUUID"
    );

  Object.defineProperty(
    globalThis.crypto,
    "randomUUID",
    {
      value: undefined,
      configurable: true,
    }
  );

  try {
    assert.match(generateId(), UUID_PATTERN);
  } finally {
    Object.defineProperty(
      globalThis.crypto,
      "randomUUID",
      originalDescriptor
    );
  }
});
