import { useState } from "react";
import { ChevronRight, Plus, UserRound, UsersRound } from "lucide-react";
import { usePrototype } from "@/context/prototype-context";
import { NavBar } from "@/components/mini/SharedUI";
import { Button } from "@/components/ui/button";
import { validateFamilyMember, type FamilyMember } from "@/lib/family-members";

const relationships = ["配偶", "父亲", "母亲", "子女", "其他"];

export function FamilyInfoScreen() {
  const { pop, familyMembers, saveFamilyMember, showToast } = usePrototype();
  const [draft, setDraft] = useState<FamilyMember | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [demoGrantedMembers, setDemoGrantedMembers] = useState<string[]>([]);
  const edit = (member: FamilyMember) => { setDraft({ ...member }); setError(null); };

  if (draft) {
    const isSelf = draft.id === "self";
    const isNew = !familyMembers.some((member) => member.id === draft.id);
    const fieldClass = "mt-2 h-12 w-full rounded-lg border border-border bg-card px-3 text-[15px] text-ink outline-none focus:border-primary";
    return (
      <div className="flex h-full flex-col bg-background pt-11">
        <NavBar title={isNew ? "添加家庭成员" : isSelf ? "本人信息" : "家人信息"} onBack={() => setDraft(null)} tone="teal" />
        <form className="flex-1 space-y-5 overflow-y-auto px-5 pb-24 pt-5" onSubmit={(event) => {
          event.preventDefault();
          const message = validateFamilyMember(draft);
          if (message) { setError(message); return; }
          saveFamilyMember({ ...draft, name: draft.name.trim(), phone: draft.phone.trim() });
          setDraft(null);
          showToast(isNew ? "家庭成员已添加" : "家庭信息已保存");
        }}>
          <label className="block text-sm text-foreground">姓名 / 称呼
            <input required className={fieldClass} value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} autoComplete="name" />
          </label>
          <label className="block text-sm text-foreground">与本人的关系
            <select disabled={isSelf} className={fieldClass} value={draft.relationship} onChange={(event) => setDraft({ ...draft, relationship: event.target.value })}>
              {isSelf ? <option>本人</option> : relationships.map((relation) => <option key={relation}>{relation}</option>)}
            </select>
          </label>
          <label className="block text-sm text-foreground">手机号
            <input required type="tel" inputMode="tel" maxLength={11} className={fieldClass} value={draft.phone} onChange={(event) => setDraft({ ...draft, phone: event.target.value })} />
          </label>
          <div className="grid grid-cols-2 gap-4">
            <label className="block text-sm text-foreground">年龄
              <input required type="number" min={0} max={120} className={fieldClass} value={draft.age} onChange={(event) => setDraft({ ...draft, age: Number(event.target.value) })} />
            </label>
            <label className="block text-sm text-foreground">性别
              <select className={fieldClass} value={draft.gender} onChange={(event) => setDraft({ ...draft, gender: event.target.value })}>
                {["女", "男", "未填写"].map((gender) => <option key={gender}>{gender}</option>)}
              </select>
            </label>
          </div>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <Button type="submit" className="h-12 w-full rounded-full text-[15px]">保存信息</Button>
        </form>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col bg-background pt-11">
      <NavBar title="家庭信息" onBack={pop} tone="teal" />
      <div className="flex-1 overflow-y-auto px-5 pb-24 pt-5">
        <div role="note" className="mb-4 rounded-xl border border-primary/15 bg-teal-soft/45 px-3.5 py-3 text-[11px] leading-5 text-teal-dark">
          家庭成员信息仅用于本原型展示。当前没有向家人共享病历，也未接入真实授权、权限校验或撤回服务；正式使用前需由本人逐项确认授权范围。
        </div>
        <div className="mb-6 flex items-center justify-between border-b border-border pb-5">
          <div><p className="text-xs text-primary">FAMILY / BENCARE+</p><h2 className="mt-2 text-[24px] font-semibold text-ink">我的家人</h2></div>
          <UsersRound className="h-8 w-8 text-primary" strokeWidth={1.3} />
        </div>
        <div className="space-y-3">
          {familyMembers.map((member) => {
            const granted = demoGrantedMembers.includes(member.id);
            return (
              <section key={member.id} className="overflow-hidden rounded-xl border border-border bg-card">
                <Button variant="ghost" aria-label={`编辑${member.name}`} onClick={() => edit(member)} className="h-auto w-full justify-start gap-3 rounded-none p-4 text-left whitespace-normal">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-muted text-primary"><UserRound className="h-6 w-6" strokeWidth={1.5} /></span>
                  <span className="min-w-0 flex-1"><span className="flex flex-wrap items-center gap-2"><span className="break-all text-[18px] font-semibold text-ink">{member.name}</span><span className="text-xs font-normal text-primary">{member.relationship}</span></span><span className="mt-1.5 block text-sm font-normal text-muted-foreground">{member.gender} · {member.age}岁 · {member.phone.slice(0, 3)}****{member.phone.slice(-4)}</span></span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                </Button>
                <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-3">
                  <div>
                    <p className="text-xs font-medium text-foreground">{member.id === "self" ? "本人病历" : "病历查看授权"}</p>
                    <p role="status" className="mt-0.5 text-[11px] text-muted-foreground">{member.id === "self" ? "由本人管理" : granted ? "演示状态：已授权" : "未授权"}</p>
                  </div>
                  {member.id !== "self" && <Button type="button" variant={granted ? "outline" : "secondary"} size="sm" onClick={() => setDemoGrantedMembers((current) => granted ? current.filter((id) => id !== member.id) : [...current, member.id])}>
                    {granted ? "模拟撤回" : "模拟授权"}
                  </Button>}
                </div>
              </section>
            );
          })}
        </div>
        <Button variant="outline" className="mt-6 h-12 w-full rounded-full border-primary text-primary" onClick={() => edit({ id: crypto.randomUUID(), name: "", relationship: "配偶", phone: "", age: 60, gender: "未填写" })}>
          <Plus className="h-4 w-4" />添加家庭成员
        </Button>
      </div>
    </div>
  );
}
