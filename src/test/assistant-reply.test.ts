import { describe, expect, it } from "vitest";
import { assistantReply } from "@/lib/assistant-reply";
import { INITIAL_COMPARE_RECORDS, INITIAL_MEDICATIONS, INITIAL_REPORTS } from "@/data/mock";

const data = { reports: INITIAL_REPORTS, compareRecords: INITIAL_COMPARE_RECORDS, medications: INITIAL_MEDICATIONS };

describe("Record-based assistant", () => {
  it("reads the latest report's actual recorded values", () => {
    const reply = assistantReply("最近病历中的胆固醇", data);
    expect(reply.text).toContain("5.8 mmol/L");
    expect(reply.sources[0]?.id).toBe("rep-1");
  });
  it("reads comparison history rather than inventing a new comparison", () => {
    const reply = assistantReply("查看比对记录", data);
    expect(reply.text).toContain("2026-11-12");
    expect(reply.sources[0]?.id).toBe("cmp-1");
    expect(reply.text).toContain("血红蛋白稳步回升，总胆固醇小幅回落");
  });
  it("keeps the previous subject for a follow-up", () => {
    expect(assistantReply("详细一点", data, "查看比对记录").sources[0]?.kind).toBe("compare");
  });
  it("does not cite a deleted source report", () => {
    const reply = assistantReply("比对记录", { ...data, reports: data.reports.filter((r) => r.id !== "rep-1") });
    expect(reply.sources).toEqual([]);
    expect(reply.text).toContain("不完整");
  });
  it("does not manufacture records for an empty archive", () => {
    expect(assistantReply("查看病历", { reports: [], medications: [], compareRecords: [] }).sources).toEqual([]);
  });
  it("does not recommend medication changes", () => {
    expect(assistantReply("可以停药吗", data).text).toContain("不能决定停药");
  });
});