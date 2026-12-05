export interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  age: number;
  gender: string;
}

export function validateFamilyMember(member: Omit<FamilyMember, "id">): string | null {
  if (!member.name.trim()) return "请填写姓名或称呼";
  if (!/^1[3-9]\d{9}$/.test(member.phone.trim())) return "请填写正确的11位手机号";
  if (!member.relationship.trim()) return "请选择与本人的关系";
  if (!Number.isInteger(member.age) || member.age < 0 || member.age > 120) return "请填写0至120岁的年龄";
  return null;
}

export function upsertFamilyMember(members: FamilyMember[], member: FamilyMember): FamilyMember[] {
  return members.some((item) => item.id === member.id)
    ? members.map((item) => item.id === member.id ? member : item)
    : [...members, member];
}