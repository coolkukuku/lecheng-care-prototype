import { useState } from "react";
import { Calendar, CheckCircle2, ChevronRight, Loader2, MapPin, ShieldCheck } from "lucide-react";
import { COMPANIONS, HOSPITALS, SERVICE_PACKAGES } from "@/data/mock";
import { usePrototype } from "@/context/prototype-context";
import { BottomSheet, NavBar } from "@/components/mini/SharedUI";

const VISIT_DATES = [
  "2026-12-02 周三 上午",
  "2026-12-03 周四 上午",
  "2026-12-03 周四 下午",
  "2026-12-04 周五 上午",
  "2026-12-05 周六 上午",
  "2026-12-06 周日 上午",
];

export function ConfirmOrderScreen({
  companionId,
  serviceId,
  hospitalId,
}: {
  companionId: string;
  serviceId: string;
  hospitalId?: string;
}) {
  const { pop, push, user, familyMembers, createOrder, showToast } = usePrototype();
  const companion = COMPANIONS.find((c) => c.id === companionId) ?? COMPANIONS[0]!;
  const service = SERVICE_PACKAGES.find((s) => s.id === serviceId) ?? SERVICE_PACKAGES[1]!;
  const initialHospital = HOSPITALS.find((h) => h.id === hospitalId) ?? HOSPITALS[0]!;

  const [forWho, setForWho] = useState<"self" | "family">("self");
  const [patientName, setPatientName] = useState(user.nickname);
  const [patientPhone, setPatientPhone] = useState(user.phone);
  const [visitDate, setVisitDate] = useState(VISIT_DATES[1]!);
  const [hospital, setHospital] = useState(initialHospital);
  const [note, setNote] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [dateOpen, setDateOpen] = useState(false);
  const [hospOpen, setHospOpen] = useState(false);

  const validatePhone = (val: string) => {
    if (!val.trim()) {
      setPhoneError("请填写联系电话");
      return false;
    }
    if (!/^1\d{10}$/.test(val.trim())) {
      setPhoneError("请输入正确的 11 位手机号");
      return false;
    }
    setPhoneError("");
    return true;
  };

  const handleSubmit = () => {
    if (!patientName.trim()) {
      showToast("请选择或填写就诊人姓名", "error");
      return;
    }
    if (!validatePhone(patientPhone)) {
      showToast("请检查联系电话格式", "error");
      return;
    }
    const order = createOrder({
      companionId: companion.id,
      serviceId: service.id,
      hospitalName: hospital.name,
      department: hospital.departments[0] ?? "门诊部",
      visitDate,
      patientName: patientName.trim(),
      patientPhone: `${patientPhone.slice(0, 3)}****${patientPhone.slice(-4)}`,
      ...(note.trim() ? { note: note.trim() } : {}),
    });
    push({ name: "payment", orderId: order.id, amount: order.amount });
  };

  return (
    <div className="flex h-full flex-col bg-background pt-11">
      <div className="bg-status-sage">
        <NavBar title="确认订单" onBack={pop} tone="teal" />
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4 pb-24">
        {/* Patient Info */}
        <div className="card-healing p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[16px] font-bold text-ink">就诊人信息</h2>
            <div className="inline-flex rounded-full bg-muted p-0.5 text-xs">
              {(
                [
                  ["self", "为本人"],
                  ["family", "为家人"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setForWho(key);
                    if (key === "self") {
                      setPatientName(user.nickname);
                      setPatientPhone(user.phone);
                      setPhoneError("");
                    } else {
                      const familyMember = familyMembers.find((member) => member.relationship !== "本人");
                      if (familyMember) {
                        setPatientName(familyMember.name);
                        setPatientPhone(familyMember.phone);
                        setPhoneError("");
                      } else {
                        showToast("请先在家庭成员中添加就诊人", "error");
                        setForWho("self");
                      }
                    }
                  }}
                  className={`rounded-full px-3 py-1 font-medium transition-colors ${
                    forWho === key ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 space-y-2.5">
            <div>
              <label htmlFor="visit-patient-name" className="text-xs text-muted-foreground">就诊人姓名 *</label>
              <input
                id="visit-patient-name"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="请输入就诊人姓名"
                className="mt-1 h-11 w-full rounded-[14px] border border-border bg-background px-3.5 text-[15px] text-ink outline-none focus:border-primary"
              />
            </div>
            <div>
              <label htmlFor="visit-patient-phone" className="text-xs text-muted-foreground">联系电话 *</label>
              <input
                id="visit-patient-phone"
                value={patientPhone}
                aria-invalid={Boolean(phoneError)}
                aria-describedby={phoneError ? "visit-phone-error" : undefined}
                onChange={(e) => {
                  setPatientPhone(e.target.value);
                  if (phoneError) validatePhone(e.target.value);
                }}
                onBlur={() => validatePhone(patientPhone)}
                placeholder="请填写 11 位手机号"
                inputMode="tel"
                className={`mt-1 h-11 w-full rounded-[14px] border bg-background px-3.5 text-[15px] text-ink outline-none ${
                  phoneError ? "border-destructive" : "border-border focus:border-primary"
                }`}
              />
              {phoneError && <p id="visit-phone-error" className="mt-1 text-xs text-destructive">{phoneError}</p>}
            </div>
          </div>
        </div>

        {/* Service Info */}
        <div className="card-healing space-y-3 p-4">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h2 className="text-[16px] font-bold text-ink">本次服务</h2>
            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary">预约摘要</span>
          </div>
          <div className="flex items-center gap-3 border-b border-border pb-3">
            <div className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold ${companion.avatarTone}`}>
              {companion.initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-bold text-ink">{service.name}</p>
              <p className="text-xs text-muted-foreground">陪诊师：{companion.name} · {service.duration}</p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">{service.desc}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setDateOpen(true)}
            className="flex w-full items-center justify-between py-1 text-left"
          >
            <span className="flex items-center gap-2 text-[14px] text-muted-foreground">
              <Calendar className="h-4 w-4 text-primary" /> 就诊时间
            </span>
            <span className="flex items-center gap-1 text-[14px] font-medium text-ink">
              {visitDate} <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setHospOpen(true)}
            className="flex w-full items-center justify-between py-1 text-left"
          >
            <span className="flex items-center gap-2 text-[14px] text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" /> 就诊医院
            </span>
            <span className="flex items-center gap-1 text-[14px] font-medium text-ink">
              {hospital.name} <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </span>
          </button>

          <div className="flex items-center justify-between py-1 text-[14px]">
            <span className="text-muted-foreground">集合地点</span>
            <span className="font-medium text-ink">门诊大厅导诊台</span>
          </div>
        </div>

        {/* Note */}
        <div className="card-healing p-4">
          <label className="text-[15px] font-bold text-ink">病情与特殊需求备注（选填）</label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            placeholder="请描述病情、是否需要轮椅或检查注意事项"
            className="mt-2 w-full rounded-[14px] border border-border bg-background p-3 text-[14px] text-ink outline-none focus:border-primary"
          />
        </div>

        {/* Fee */}
        <div className="card-healing space-y-2 p-4 text-[14px]">
          <div className="flex justify-between">
            <span className="text-muted-foreground">服务费（{service.name}）</span>
            <span className="font-num font-medium text-ink">¥{service.price}</span>
          </div>
          <div className="flex justify-between border-t border-border pt-2">
            <span className="font-semibold text-ink">实付合计</span>
            <span className="font-num text-[20px] font-bold text-primary">¥{service.price}</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-border bg-card px-4 py-3">
        <div>
          <span className="text-xs text-muted-foreground">合计</span>
          <p className="font-num text-[24px] font-bold leading-none text-primary">¥{service.price}</p>
        </div>
        <button
          type="button"
          onClick={handleSubmit}
          className="bg-teal-hero h-12 rounded-full px-8 text-[15px] font-semibold text-primary-foreground shadow-sm"
        >
          微信支付
        </button>
      </div>

      <BottomSheet open={dateOpen} onClose={() => setDateOpen(false)} title="选择就诊时间">
        <div className="space-y-2">
          {VISIT_DATES.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => {
                setVisitDate(d);
                setDateOpen(false);
              }}
              className={`h-12 w-full rounded-2xl border px-4 text-left text-[15px] font-medium ${
                visitDate === d ? "border-primary bg-teal-soft text-teal-dark" : "border-border bg-card text-ink"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </BottomSheet>

      <BottomSheet open={hospOpen} onClose={() => setHospOpen(false)} title="选择就诊医院">
        <div className="space-y-2">
          {HOSPITALS.map((h) => (
            <button
              key={h.id}
              type="button"
              onClick={() => {
                setHospital(h);
                setHospOpen(false);
              }}
              className={`flex w-full items-center justify-between rounded-2xl border p-3.5 text-left ${
                hospital.id === h.id ? "border-primary bg-teal-soft" : "border-border bg-card"
              }`}
            >
              <span className="text-[15px] font-medium text-ink">{h.name}</span>
              <span className="font-num text-xs text-primary">{h.distanceKm}km</span>
            </button>
          ))}
        </div>
      </BottomSheet>
    </div>
  );
}

export function PaymentFlowScreen({ orderId, amount }: { orderId: string; amount: number }) {
  const { pop, push, resetToTab, markOrderPaid, orders } = usePrototype();
  const [phase, setPhase] = useState<"sheet" | "paying" | "success">("sheet");
  const order = orders.find((o) => o.id === orderId);

  const handlePay = () => {
    setPhase("paying");
    window.setTimeout(() => {
      markOrderPaid(orderId);
      setPhase("success");
    }, 1200);
  };

  if (phase === "paying") {
    return (
      <div className="flex h-full flex-col items-center justify-center bg-card px-6 text-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-[16px] font-semibold text-ink">正在支付…</p>
        <p className="mt-1 text-xs text-muted-foreground">微信安全支付加密校验中</p>
      </div>
    );
  }

  if (phase === "success") {
    return (
      <div className="flex h-full flex-col bg-background pt-11">
        <div className="bg-status-sage flex flex-col items-center rounded-b-[32px] px-6 pb-10 pt-14 text-center text-ink">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-card text-primary shadow-md">
            <CheckCircle2 className="h-10 w-10" />
          </span>
          <h2 className="mt-3 text-[22px] font-bold">支付成功</h2>
          <p className="mt-1 text-[14px] text-foreground">陪诊师将在 30 分钟内确认接单</p>
        </div>

        <div className="-mt-5 flex-1 px-4">
          <div className="card-healing space-y-2.5 p-4 text-[14px]">
            <div className="flex justify-between">
              <span className="text-muted-foreground">订单编号</span>
              <span className="font-num font-medium text-ink">{order?.orderNo ?? "202612030099"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">服务项目</span>
              <span className="font-medium text-ink">{order?.serviceName ?? "全程陪诊 6 小时"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">就诊时间</span>
              <span className="font-medium text-ink">{order?.visitDate ?? "2026-12-03 周四 上午"}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-2">
              <span className="text-muted-foreground">实付金额</span>
              <span className="font-num text-[18px] font-bold text-primary">¥{amount}.00</span>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={() => push({ name: "orderDetail", orderId })}
              className="bg-teal-hero h-12 w-full rounded-full text-[15px] font-semibold text-primary-foreground shadow-sm"
            >
              查看订单
            </button>
            <button
              type="button"
              onClick={() => resetToTab("home")}
              className="h-12 w-full rounded-full border border-primary bg-card text-[15px] font-semibold text-primary"
            >
              返回首页
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-end bg-ink/45">
      <div className="rounded-t-[24px] bg-card px-5 pb-8 pt-4 shadow-2xl animate-in slide-in-from-bottom duration-200">
        <div className="flex items-center justify-between">
          <button type="button" onClick={pop} className="text-sm text-muted-foreground">
            取消
          </button>
          <span className="flex items-center gap-1 text-[15px] font-semibold text-ink">
            <ShieldCheck className="h-4 w-4 text-success" /> 微信支付
          </span>
          <span className="w-8" />
        </div>

        <div className="my-6 text-center">
          <span className="inline-flex rounded-full bg-warning-soft px-2.5 py-1 text-[11px] font-medium text-warning">演示支付 · 不会实际扣款</span>
          <p className="mt-3 text-xs text-muted-foreground">陪诊通 · 乐城智慧医养</p>
          <p className="font-num mt-1 text-[36px] font-bold text-ink">¥{amount}.00</p>
        </div>

        <div className="mb-6 flex items-center justify-between rounded-2xl bg-muted px-4 py-3 text-[14px]">
          <span className="text-muted-foreground">付款方式</span>
          <span className="font-semibold text-ink">微信零钱（余额充足）</span>
        </div>

        <button
          type="button"
          onClick={handlePay}
          className="h-12 w-full rounded-full bg-success text-[16px] font-semibold text-primary-foreground shadow-sm transition-transform active:scale-[0.98]"
        >
          立即支付 ¥{amount}.00
        </button>
      </div>
    </div>
  );
}
