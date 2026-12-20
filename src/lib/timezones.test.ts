import { describe, expect, it } from "vitest";
import { getBrowserTimeZone, getTimeZoneLabel } from "./timezones";

describe("getTimeZoneLabel", () => {
  it.each([
    { value: "Asia/Tokyo", expected: "Asia/Tokyo (JST)" },
    { value: "Etc/Unknown", expected: "Etc/Unknown" },
  ])("$value → $expected", ({ value, expected }) => {
    expect(getTimeZoneLabel(value)).toBe(expected);
  });
});

describe("getBrowserTimeZone", () => {
  it("環境のタイムゾーンを返すこと", () => {
    expect(getBrowserTimeZone()).toBe("Asia/Tokyo");
  });
});
