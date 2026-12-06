import { describe, expect, it } from "vitest";
import { contacts, dict, raceResults } from "@/content/site";

describe("Supplied portfolio facts", () => {
  it("preserves all seven official race results in chronological order", () => {
    expect(raceResults).toEqual([
      { name: "Almaty Half Marathon", date: "2026-04-19", distanceKm: 10, finishTime: "1:02:00" },
      { name: "Do.Star Run", date: "2026-05-07", distanceKm: 10, finishTime: "1:08:00" },
      { name: "Shymkent Marathon", date: "2026-09-11", distanceKm: 10, finishTime: "1:00:00" },
      { name: "Almaty Marathon", date: "2026-09-27", distanceKm: 21.1, finishTime: "2:28:00" },
      { name: "Turkistan Marathon", date: "2026-10-25", distanceKm: 21.1, finishTime: "2:14:00" },
      { name: "SDU Run", date: "2026-11-08", distanceKm: 10, finishTime: "58:00" },
      { name: "City Run", date: "2026-11-15", distanceKm: 10, finishTime: "56:00" },
    ]);
  });
  it("uses the supplied contact destinations", () => {
    expect(contacts).toEqual({ email: "ernar-abdizhalel06@mail.ru", github: "https://github.com/theernar", linkedin: "https://www.linkedin.com/in/yernar-abdizhaleluly-b01966341/", telegram: "https://t.me/ernar_nurmaganbet" });
  });
  it("ends ToiAlem experience in May 2026", () => {
    expect(dict.en.experience.items.find((item) => item.org === "ToiAlem")?.period).toBe("Sep 2025 — May 2026");
  });
});