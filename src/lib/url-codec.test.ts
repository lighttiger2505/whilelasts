import { describe, expect, it } from "vitest";
import type { ConfigV1 } from "@/types/config";
import { decodeConfig, encodeConfig } from "./url-codec";

describe("encodeConfig / decodeConfig", () => {
  it.each<{ name: string; config: ConfigV1 }>([
    { name: "標準的な設定", config: { v: 1, a: 80, b: "1990-06-15", t: "Asia/Tokyo" } },
    { name: "別のタイムゾーン", config: { v: 1, a: 100, b: "2000-01-01", t: "America/New_York" } },
  ])("$name を往復できること", ({ config }) => {
    expect(decodeConfig(encodeConfig(config))).toEqual(config);
  });

  it("URL-safe な文字だけを出力すること", () => {
    const encoded = encodeConfig({ v: 1, a: 80, b: "1990-06-15", t: "Asia/Tokyo" });
    expect(encoded).toMatch(/^[A-Za-z0-9_-]+$/);
  });

  it("キー順に関係なく同じ文字列になること", () => {
    const a = encodeConfig({ v: 1, a: 80, b: "1990-06-15", t: "UTC" });
    const b = encodeConfig({ t: "UTC", b: "1990-06-15", a: 80, v: 1 });
    expect(a).toBe(b);
  });
});

describe("decodeConfig", () => {
  const toBase64Url = (json: string) => btoa(json).replace(/=+$/, "");

  it.each([
    { name: "Base64 として不正", input: "!!!" },
    { name: "JSON として不正", input: toBase64Url("not json") },
    { name: "JSON が null", input: toBase64Url("null") },
    { name: "キーが不足", input: toBase64Url('{"v":1,"a":80,"b":"1990-06-15"}') },
  ])("$name なら null を返すこと", ({ input }) => {
    expect(decodeConfig(input)).toBeNull();
  });
});
