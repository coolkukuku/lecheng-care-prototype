import { describe, expect, it } from "vitest";
import { getCities, isValidLocation } from "@/data/regions";

describe("Province and city selection", () => {
  it("returns cities belonging to the selected province", () => {
    expect(getCities("海南省")).toContain("琼海市");
    expect(getCities("广东省")).toContain("广州市");
    expect(getCities("广东省")).not.toContain("琼海市");
  });

  it("rejects a city that belongs to another province", () => {
    expect(isValidLocation("海南省", "琼海市")).toBe(true);
    expect(isValidLocation("广东省", "琼海市")).toBe(false);
  });

  it("keeps municipalities at city level without a district level", () => {
    expect(getCities("北京市")).toEqual(["北京市"]);
  });
});