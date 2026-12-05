import { describe, expect, it } from "vitest";
import { groupMedicalArchive } from "@/lib/medical-archive";
import { INITIAL_REPORTS } from "@/data/mock";

describe("monthly medical folders", () => {
  it("opens only the records belonging to the selected month", () => {
    const folders = groupMedicalArchive(INITIAL_REPORTS);
    expect(folders.find(folder => folder.month === "2026-11")?.records.map(report => report.id)).toEqual(["rep-1", "rep-2", "rep-3"]);
    expect(folders.find(folder => folder.month === "2026-10")?.records.map(report => report.id)).toEqual(["rep-4", "rep-5"]);
    expect(folders.find(folder => folder.month === "2026-08")?.records.map(report => report.id)).toEqual(["rep-6"]);
  });
  it("orders folders newest first without altering source data", () => {
    const input = [...INITIAL_REPORTS].reverse();
    const before = input.map(report => report.id);
    expect(groupMedicalArchive(input).map(folder => folder.month)).toEqual(["2026-11", "2026-10", "2026-08"]);
    expect(input.map(report => report.id)).toEqual(before);
  });
  it("does not retain a folder after all of its records are removed", () => {
    expect(groupMedicalArchive(INITIAL_REPORTS.filter(report => report.monthGroup !== "2026-11")).map(folder => folder.month)).toEqual(["2026-10", "2026-08"]);
    expect(groupMedicalArchive([])).toEqual([]);
  });
});
