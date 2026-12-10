import { describe, expect, it } from "vitest";
import { dueDate } from "../src/shop/dates.js";

describe("dueDate", () => {
  it("bleibt an einem Werktag unverändert", () => {
    // 2026-11-02 + 30 Tage = Mittwoch, 2026-12-02
    expect(dueDate("2026-11-02")).toBe("2026-12-02");
  });

  it("verschiebt Sonntag auf Montag", () => {
    // 2026-11-06 + 30 Tage = Sonntag, 2026-12-06 -> Montag, 2026-12-07
    expect(dueDate("2026-11-06")).toBe("2026-12-07");
  });

  it("verschiebt Samstag auf Montag", () => {
    // 2026-11-05 + 30 Tage = Samstag, 2026-12-05 -> Montag, 2026-12-07
    expect(dueDate("2026-11-05")).toBe("2026-12-07");
  });
});
