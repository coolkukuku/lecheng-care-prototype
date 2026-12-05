import { describe, expect, it } from "vitest";
import { upsertFamilyMember, type FamilyMember } from "@/lib/family-members";

const self: FamilyMember = { id: "self", name: "张阿姨", relationship: "本人", phone: "13800136688", age: 68, gender: "女" };
const family: FamilyMember = { id: "family-1", name: "李大爷", relationship: "配偶", phone: "13900136688", age: 70, gender: "男" };

describe("Family information", () => {
  it("adds a family member without replacing the owner", () => {
    expect(upsertFamilyMember([self], family)).toEqual([self, family]);
  });
  it("updates family information without duplicating members", () => {
    const updated = { ...family, name: "李爷爷", phone: "13900136689" };
    expect(upsertFamilyMember([self, family], updated)).toEqual([self, updated]);
  });
  it("allows the owner to edit their own information", () => {
    const updated = { ...self, name: "张女士" };
    expect(upsertFamilyMember([self, family], updated)).toEqual([updated, family]);
  });
});