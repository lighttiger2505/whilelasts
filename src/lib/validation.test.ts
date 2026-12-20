import { describe, expect, it } from "vitest";
import { validateAge, validateBirthday, validateConfig, validateTimeZone } from "./validation";

describe("validateConfig", () => {
  const valid = { v: 1, a: 80, b: "1990-06-15", t: "Asia/Tokyo" };

  it.each([
    { name: "正しい設定", input: valid, expected: true },
    { name: "null", input: null, expected: false },
    { name: "文字列", input: "config", expected: false },
    { name: "バージョン違い", input: { ...valid, v: 2 }, expected: false },
    { name: "年齢が文字列", input: { ...valid, a: "80" }, expected: false },
    { name: "年齢が0", input: { ...valid, a: 0 }, expected: false },
    { name: "年齢が小数", input: { ...valid, a: 80.5 }, expected: false },
    { name: "誕生日が数値", input: { ...valid, b: 19900615 }, expected: false },
    { name: "誕生日の形式違い", input: { ...valid, b: "1990/06/15" }, expected: false },
    { name: "誕生日が解釈不能", input: { ...valid, b: "1990-13-45" }, expected: false },
    { name: "存在しない日付", input: { ...valid, b: "2023-02-30" }, expected: false },
    { name: "タイムゾーンが数値", input: { ...valid, t: 9 }, expected: false },
    { name: "不正なタイムゾーン", input: { ...valid, t: "Mars/Olympus" }, expected: false },
  ])("$name → $expected", ({ input, expected }) => {
    expect(validateConfig(input)).toBe(expected);
  });
});

describe("validateAge", () => {
  it.each([
    { age: 1, expected: true },
    { age: 150, expected: true },
    { age: 0, expected: false },
    { age: 151, expected: false },
    { age: 80.5, expected: false },
  ])("$age → $expected", ({ age, expected }) => {
    expect(validateAge(age)).toBe(expected);
  });
});

describe("validateBirthday", () => {
  it.each([
    { birthday: "1990-06-15", expected: true },
    { birthday: "2024-02-29", expected: true },
    { birthday: "2023-02-29", expected: false },
    { birthday: "1990-13-45", expected: false },
    { birthday: "1990-6-15", expected: false },
  ])("$birthday → $expected", ({ birthday, expected }) => {
    expect(validateBirthday(birthday)).toBe(expected);
  });
});

describe("validateTimeZone", () => {
  it.each([
    { timeZone: "Asia/Tokyo", expected: true },
    { timeZone: "UTC", expected: true },
    { timeZone: "Mars/Olympus", expected: false },
  ])("$timeZone → $expected", ({ timeZone, expected }) => {
    expect(validateTimeZone(timeZone)).toBe(expected);
  });
});
