import { describe, expect, it } from "@effect/vitest";

import { rebrandCopy } from "./copy.ts";

describe("rebrandCopy", () => {
  it("rebrands product tokens", () => {
    expect(rebrandCopy("T3 Code is ready")).toBe("Pensum is ready");
    expect(rebrandCopy("T3 Code CLI")).toBe("Pensum CLI");
    expect(rebrandCopy("T3 Connect")).toBe("Pensum Connect");
    expect(rebrandCopy("https://t3.codes/download")).toBe("https://pensum.app/download");
  });

  it("preserves attribution", () => {
    const text = "An unofficial fork based on the T3 Code source code";
    expect(rebrandCopy(text)).toBe(text);
  });
});
