import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ConfigV1 } from "@/types/config";
import { clearConfigFromStorage, loadConfigFromStorage, saveConfigToStorage } from "./storage";

const KEY = "whilelasts_config";
const config: ConfigV1 = { v: 1, a: 80, b: "1990-06-15", t: "Asia/Tokyo" };

// Tests run in node, which has no localStorage.
function createStorage(): Storage {
  const data = new Map<string, string>();
  return {
    get length() {
      return data.size;
    },
    clear: () => data.clear(),
    getItem: (key) => data.get(key) ?? null,
    key: (index) => [...data.keys()][index] ?? null,
    removeItem: (key) => void data.delete(key),
    setItem: (key, value) => void data.set(key, value),
  };
}

function throwingStorage(): Storage {
  const fail = () => {
    throw new Error("SecurityError");
  };
  return { ...createStorage(), getItem: fail, setItem: fail, removeItem: fail };
}

describe("storage", () => {
  beforeEach(() => {
    vi.stubGlobal("localStorage", createStorage());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("保存した設定を読み込めること", () => {
    expect(saveConfigToStorage(config)).toBe(true);
    expect(loadConfigFromStorage()).toEqual(config);
  });

  it("未保存なら null を返すこと", () => {
    expect(loadConfigFromStorage()).toBeNull();
  });

  it("不正な設定は null を返し、削除すること", () => {
    localStorage.setItem(KEY, JSON.stringify({ ...config, a: -1 }));
    expect(loadConfigFromStorage()).toBeNull();
    expect(localStorage.getItem(KEY)).toBeNull();
  });

  it("不正な JSON なら null を返すこと", () => {
    localStorage.setItem(KEY, "{broken");
    expect(loadConfigFromStorage()).toBeNull();
  });

  it("clearConfigFromStorage で削除されること", () => {
    saveConfigToStorage(config);
    clearConfigFromStorage();
    expect(localStorage.getItem(KEY)).toBeNull();
  });

  it("localStorage が例外を投げても失敗を返すだけであること", () => {
    vi.stubGlobal("localStorage", throwingStorage());
    expect(loadConfigFromStorage()).toBeNull();
    expect(saveConfigToStorage(config)).toBe(false);
    expect(() => clearConfigFromStorage()).not.toThrow();
  });
});
