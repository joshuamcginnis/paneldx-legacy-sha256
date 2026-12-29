import { describe, expect, it } from "vitest";

import { CORE_SCHEMA_VERSION } from "./index.ts";

describe("core scaffold", () => {
  it("exports a schema version placeholder", () => {
    expect(CORE_SCHEMA_VERSION).toBe("0.0.0-placeholder");
  });
});
