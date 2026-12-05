import { useState } from "react";
import { Check, ChevronRight, Clock, Copy, Loader2, Phone } from "lucide-react";
const mascotTeal = "/prototype/src/assets/mascot-teal.png";
import type { OrderItem } from "@/data/mock";
import { usePrototype } from "@/context/prototype-context";
import {
  CenterDialog,
  EmptyState,
  NavBar,
  StarRating,
  StatusBadge,
  StepTimeline,
} from "@/components/mini/SharedUI";

const ORDER_TABS = [
  { key: "all", label: "全部" },
  { key: "pending_pay", label: "待付款" },
  { key: "pending_service", label: "待服务" },
  { key: "in_service", label: "服务中" },
  { key: "completed", label: "已完成" },
  { key: "cancelled", label: "已取消" },
] as const;

export function OrderListScreen({ initialTab }: { initialTab?: string }) {
  const { pop, push, switchTab, orders, showToast } = usePrototype();
  const [tab, setTab] = useState<string>(initialTab ?? "all");
  const [cancelTarget, setCancelTarget] = useState<OrderItem | null>(null);

  const pendingPayCount = orders.filter((o) => o.status === "pending_pay").length;
  const filtered = tab === "all" ? orders : orders.filter((o) => o.status === tab);

  return (
    <div className="flex h-full flex-col bg-background pt-11">
      <div className="bg-status-sage">
        <NavBar title="我的订单" onBack={pop} tone="teal" />
      </div>

      <div className="no-scrollbar flex shrink-0 border-b border-border bg-card px-2">
        {ORDER_TABS.map((t) => {
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`relative shrink-0 px-3 py-3 text-[13px] font-medium transition-colors ${
                active ? "font-bold text-primary" : "text-muted-foreground"
              }`}
            >
              <span>{t.label}</span>
              {t.key === "pending_pay" && pendingPayCount > 0 && (
                <span className="ml-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground">
                  {pendingPayCount}
                </span>
              )}
              {active && <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-primary" />}
            </button>
          );
        })}
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {filtered.length === 0 ? (
          <EmptyState
            message="还没有该状态的订单，去预约一位陪诊师吧"
            actionLabel="去陪诊"
            onAction={() => switchTab("companion")}
          />
        ) : (
          <div className="space-y-3">
            {filtered.map((order) => (
              <div key={order.id} className="card-healing p-4">
                <button
                  type="button"
                  onClick={() => push({ name: "orderDetail", orderId: order.id })}
                  className="w-full text-left"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[15px] font-bold text-ink">{order.serviceName}</span>
                    <StatusBadge status={order.status} />
                  </div>
                  {order.status === "cancelled" && order.refundStatus && (
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        push({ name: "refundProgress", orderId: order.id });
                      }}
                      className="mt-1 inline-flex items-center text-xs font-medium text-warning"
                    >
                      退款中 · 查看进度 <ChevronRight className="h-3.5 w-3.5" />
                    </span>
                  )}
                  <div className="mt-3 flex items-center gap-2.5">
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${order.companionTone}`}>
                      {order.companionInitials}
                    </div>
                    <div className="min-w-0 flex-1 text-xs text-muted-foreground">
                      <p className="font-medium text-ink">
                        陪诊师：{order.companionName} · {order.visitDate}
                      </p>
                      <p className="mt-0.5 truncate">{order.hospitalName} · {order.department}</p>
                    </div>
                  </div>
                </button>

                <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                  <span className="font-num text-[18px] font-bold text-primary">¥{order.amount}</span>
                  <div className="flex items-center gap-2">
                    {order.status === "pending_pay" && (
                      <>
                        <button
                          type="button"
                          onClick={() => setCancelTarget(order)}
                          className="h-9 rounded-full border border-border px-3.5 text-xs font-medium text-foreground"
                        >
                          取消订单
                        </button>
                        <button
                          type="button"
                          onClick={() => push({ name: "payment", orderId: order.id, amount: order.amount })}
                          className="bg-teal-hero h-9 rounded-full px-4 text-xs font-semibold text-primary-foreground"
                        >
                          去支付
                        </button>
                      </>
                    )}
                    {order.status === "pending_service" && (
                      <>
                        <button
                          type="button"
                          onClick={() => setCancelTarget(order)}
                          className="h-9 rounded-full border border-border px-3.5 text-xs font-medium text-foreground"
                        >
                          取消订单
                        </button>
                        <button
                          type="button"
                          onClick={() => push({ name: "orderDetail", orderId: order.id })}
                          className="h-9 rounded-full bg-teal-soft px-4 text-xs font-semibold text-teal-dark"
                        >
                          查看详情
                        </button>
                      </>
                    )}
                    {order.status === "in_service" && (
                      <a
                        href={`tel:${order.companionPhone}`}
                        onClick={() => showToast(`正在拨打陪诊师 ${order.companionName}`)}
                        className="bg-teal-hero inline-flex h-9 items-center gap-1 rounded-full px-4 text-xs font-semibold text-primary-foreground"
                      >
                        <Phone className="h-3.5 w-3.5" /> 联系陪诊师
                      </a>
                    )}
                    {order.status === "completed" &&
                      (order.reviewed ? (
                        <button
                          type="button"
                          onClick={() => switchTab("companion")}
                          className="h-9 rounded-full border border-primary px-4 text-xs font-semibold text-primary"
                        >
                          再次预约
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => push({ name: "review", orderId: order.id })}
                          className="bg-teal-hero h-9 rounded-full px-4 text-xs font-semibold text-primary-foreground"
                        >
                          去评价
                        </button>
                      ))}
                    {order.status === "cancelled" && (
                      <button
                        type="button"
                        onClick={() => switchTab("companion")}
                        className="h-9 rounded-full border border-primary px-4 text-xs font-semibold text-primary"
                      >
                        再次预约
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <CancelOrderDialog order={cancelTarget} onClose={() => setCancelTarget(null)} />
    </div>
  );
}

export function OrderDetailScreen({ orderId }: { orderId: string }) {
  const { pop, push, switchTab, orders, showToast } = usePrototype();
  const [cancelOpen, setCancelOpen] = useState(false);
  const order = orders.find((o) => o.id === orderId) ?? orders[0]!;

  const heroMeta: Record<OrderItem["status"], { title: string; sub: string; extra: string }> = {
    pending_pay: { title: "待付款", sub: "请在 29:59 内完成支付，超时订单自动关闭", extra: "剩余 29:48" },
    pending_service: { title: "待服务", sub: "支付成功，陪诊师将在 30 分钟内确认接单", extra: "可免费取消" },
    in_service: { title: "服务中", sub: "陪诊师已到达医院，正在全程陪同就诊", extra: "预计 12:30 结束" },
    completed: { title: "已完成", sub: "本次陪诊服务已顺利结束，祝您健康顺遂", extra: "感谢信赖" },
    cancelled: { title: "已取消", sub: `取消原因：${order.cancelReason ?? "用户主动取消"}`, extra: order.refundStatus ? "退款处理中" : "订单已关闭" },
  };
  const meta = heroMeta[order.status];

  const timelineSteps =
    order.status === "pending_pay"
      ? [
          { title: "订单创建", time: order.createdAt.slice(5), state: "done" as const },
          { title: "等待微信支付", state: "current" as const },
        ]
      : order.status === "pending_service"
        ? [
            { title: "订单创建", time: order.createdAt.slice(5), state: "done" as const },
            { title: "支付成功", time: "刚刚", state: "done" as const },
            { title: "等待陪诊师接单", state: "current" as const },
            { title: "服务完成", state: "upcoming" as const },
          ]
        : order.status === "in_service"
          ? [
              { title: "订单创建", time: "10:02", state: "done" as const },
              { title: "支付成功", time: "10:03", state: "done" as const },
              { title: "陪诊师已接单", time: "10:15", state: "done" as const },
              { title: "已到达医院导诊台", time: "11:40", state: "done" as const },
              { title: "服务进行中", desc: "心内科候诊陪同中", state: "current" as const },
              { title: "服务完成", state: "upcoming" as const },
            ]
          : order.status === "completed"
            ? [
                { title: "支付成功", time: "11-17 11:08", state: "done" as const },
                { title: "陪诊师已接单", time: "11-17 11:20", state: "done" as const },
                { title: "已到达医院", time: "11-18 13:50", state: "done" as const },
                { title: "服务完成", time: "11-18 17:15", state: "done" as const },
              ]
            : [
                { title: "订单创建", time: order.createdAt.slice(5), state: "done" as const },
                { title: "订单已取消", desc: order.cancelReason ?? "用户取消", state: "done" as const },
              ];

  return (
    <div className="flex h-full flex-col bg-background pt-11">
      <div className="bg-status-sage">
        <NavBar title="订单详情" onBack={pop} tone="teal" />
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4 pb-24">
        {/* Status Hero */}
        <div className="bg-teal-hero relative overflow-hidden rounded-[20px] p-4 text-primary-foreground shadow-md">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h2 className="text-[22px] font-bold">{meta.title}</h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-primary-foreground/20 px-2.5 py-0.5 text-[11px]">
                  <Clock className="h-3 w-3" /> {meta.extra}
                </span>
              </div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-primary-foreground/90">{meta.sub}</p>
            </div>
            <img src={mascotTeal} alt="小乐" width={1024} height={1024} className="-mb-2 h-20 w-20 shrink-0 object-contain" />
          </div>
          {order.status === "cancelled" && order.refundStatus && (
            <button
              type="button"
              onClick={() => push({ name: "refundProgress", orderId: order.id })}
              className="mt-3 inline-flex items-center gap-1 rounded-full bg-card px-3.5 py-1.5 text-xs font-semibold text-teal-dark"
            >
              查看退款进度 <ChevronRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Companion Row */}
        <div className="card-healing flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className={`flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold ${order.companionTone}`}>
              {order.companionInitials}
            </div>
            <div>
              <p className="text-[15px] font-bold text-ink">{order.companionName} · 持证陪诊师</p>
              <p className="text-xs text-muted-foreground">4.9 分 · 实名与健康证已核验</p>
            </div>
          </div>
          <a
            href={`tel:${order.companionPhone}`}
            onClick={() => showToast(`正在拨打 ${order.companionName}`)}
            aria-label="拨打陪诊师电话"
            className="bg-teal-hero flex h-11 w-11 items-center justify-center rounded-full text-primary-foreground shadow-sm"
          >
            <Phone className="h-5 w-5" />
          </a>
        </div>

        {/* Service Timeline */}
        <div className="card-healing p-4">
          <h3 className="mb-3 text-[16px] font-bold text-ink">服务进度时间线</h3>
          <StepTimeline steps={timelineSteps} />
        </div>

        {/* Unified service summary */}
        <section className="card-healing space-y-3 p-4 text-[14px]" aria-labelledby="order-service-summary">
          <div className="flex items-start justify-between gap-3 border-b border-border pb-3">
            <div>
              <h3 id="order-service-summary" className="text-[16px] font-bold text-ink">本次服务安排</h3>
              <p className="mt-1 text-xs text-muted-foreground">陪诊师、就诊安排与费用一目了然</p>
            </div>
            <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">{order.serviceName}</span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="shrink-0 text-muted-foreground">就诊时间</span>
            <span className="text-right font-medium text-ink">{order.visitDate}</span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="shrink-0 text-muted-foreground">就诊医院</span>
            <span className="text-right font-medium text-ink">{order.hospitalName} · {order.department}</span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="shrink-0 text-muted-foreground">集合地点</span>
            <span className="text-right font-medium text-ink">{order.meetingPoint}</span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="shrink-0 text-muted-foreground">就诊人</span>
            <span className="text-right font-medium text-ink">{order.patientName}（{order.patientPhone}）</span>
          </div>
          {order.note && (
            <div className="rounded-xl bg-muted/70 px-3 py-2.5 text-[12px] leading-5 text-muted-foreground">
              特殊需求：{order.note}
            </div>
          )}
          <div className="flex items-center justify-between border-t border-border pt-3">
            <span className="text-muted-foreground">实付金额</span>
            <span className="font-num text-[20px] font-bold text-primary">¥{order.amount}</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">订单编号</span>
            <button
              type="button"
              onClick={() => showToast("已复制订单号")}
              className="font-num inline-flex items-center gap-1 font-medium text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={`复制订单编号 ${order.orderNo}`}
            >
              {order.orderNo} <Copy className="h-3.5 w-3.5 text-primary" />
            </button>
          </div>
        </section>
      </div>

      {/* Status-aware Sticky Footer — strictly NO refund/cancel in in_service */}
      <div className="absolute bottom-0 left-0 right-0 flex gap-3 border-t border-border bg-card px-4 py-3">
        {order.status === "pending_pay" && (
          <>
            <button type="button" onClick={() => setCancelOpen(true)} className="h-12 flex-1 rounded-full border border-border text-[15px] font-medium text-foreground">
              取消订单
            </button>
            <button
              type="button"
              onClick={() => push({ name: "payment", orderId: order.id, amount: order.amount })}
              className="bg-teal-hero h-12 flex-[1.5] rounded-full text-[15px] font-semibold text-primary-foreground"
            >
              去支付（29:48）
            </button>
          </>
        )}
        {order.status === "pending_service" && (
          <>
            <button type="button" onClick={() => setCancelOpen(true)} className="h-12 flex-1 rounded-full border border-border text-[15px] font-medium text-foreground">
              取消/退款
            </button>
            <a
              href={`tel:${order.companionPhone}`}
              onClick={() => showToast(`正在拨打 ${order.companionName}`)}
              className="bg-teal-hero flex h-12 flex-[1.4] items-center justify-center gap-1.5 rounded-full text-[15px] font-semibold text-primary-foreground"
            >
              <Phone className="h-4 w-4" /> 联系陪诊师
            </a>
          </>
        )}
        {order.status === "in_service" && (
          <a
            href={`tel:${order.companionPhone}`}
            onClick={() => showToast(`正在拨打 ${order.companionName}`)}
            className="bg-teal-hero flex h-12 w-full items-center justify-center gap-2 rounded-full text-[15px] font-semibold text-primary-foreground"
          >
            <Phone className="h-4 w-4" /> 联系陪诊师
          </a>
        )}
        {order.status === "completed" && (
          <>
            <button type="button" onClick={() => switchTab("companion")} className="h-12 flex-1 rounded-full border border-primary text-[15px] font-semibold text-primary">
              再次预约
            </button>
            <button
              type="button"
              disabled={order.reviewed}
              onClick={() => push({ name: "review", orderId: order.id })}
              className={`h-12 flex-[1.3] rounded-full text-[15px] font-semibold ${
                order.reviewed ? "bg-muted text-muted-foreground" : "bg-teal-hero text-primary-foreground"
              }`}
            >
              {order.reviewed ? "已评价" : "去评价"}
            </button>
          </>
        )}
        {order.status === "cancelled" && (
          <button type="button" onClick={() => switchTab("companion")} className="bg-teal-hero h-12 w-full rounded-full text-[15px] font-semibold text-primary-foreground">
            再次预约
          </button>
        )}
      </div>

      <CancelOrderDialog order={cancelOpen ? order : null} onClose={() => setCancelOpen(false)} />
    </div>
  );
}

function CancelOrderDialog({ order, onClose }: { order: OrderItem | null; onClose: () => void }) {
  const { cancelOrder, push, showToast } = usePrototype();
  const [reason, setReason] = useState("行程有变");
  const reasons = ["行程有变", "重复下单", "服务不符", "其他"];

  if (!order) return null;
  const wasPaid = order.status === "pending_service";

  return (
    <CenterDialog open={!!order} onClose={onClose} title="确认取消订单？">
      <p className="text-[13px] leading-relaxed text-muted-foreground">
        {wasPaid
          ? "取消后订单将关闭，已支付金额将原路退回微信支付（1-3 个工作日）。"
          : "取消后该待付款订单将立即关闭。"}
      </p>
      <div className="mt-3 space-y-2">
        {reasons.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setReason(r)}
            className={`flex h-10 w-full items-center justify-between rounded-xl border px-3 text-[14px] ${
              reason === r ? "border-primary bg-teal-soft text-teal-dark font-medium" : "border-border text-ink"
            }`}
          >
            <span>{r}</span>
            {reason === r && <Check className="h-4 w-4 text-primary" />}
          </button>
        ))}
      </div>
      <div className="mt-4 flex gap-2.5">
        <button type="button" onClick={onClose} className="h-11 flex-1 rounded-full bg-muted text-[14px] font-medium text-foreground">
          再想想
        </button>
        <button
          type="button"
          onClick={() => {
            cancelOrder(order.id, reason);
            onClose();
            showToast(wasPaid ? "已取消，退款处理中" : "订单已取消");
            if (wasPaid) push({ name: "refundProgress", orderId: order.id });
          }}
          className="bg-teal-hero h-11 flex-1 rounded-full text-[14px] font-semibold text-primary-foreground"
        >
          确认取消
        </button>
      </div>
    </CenterDialog>
  );
}

export function RefundProgressScreen({ orderId }: { orderId: string }) {
  const { pop, orders, setContactOpen } = usePrototype();
  const order = orders.find((o) => o.id === orderId) ?? orders[0]!;

  return (
    <div className="flex h-full flex-col bg-background pt-11">
      <div className="bg-status-sage">
        <NavBar title="退款进度" onBack={pop} tone="teal" />
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto p-4 pb-24">
        <div className="card-healing flex items-center justify-between p-4">
          <div>
            <p className="text-xs text-muted-foreground">退款金额</p>
            <p className="font-num mt-1 text-[30px] font-bold text-ink">¥{order.amount}.00</p>
          </div>
          <span className="rounded-full bg-warning-soft px-3.5 py-1 text-xs font-semibold text-warning">退款中</span>
        </div>

        <div className="card-healing p-4">
          <h3 className="mb-3 text-[16px] font-bold text-ink">处理节点</h3>
          <StepTimeline
            steps={[
              { title: "提交退款申请", time: "12-03 10:20", state: "done" },
              { title: "平台审核通过", time: "12-03 11:05", state: "done" },
              { title: "微信原路退款中", desc: "预计 1-3 个工作日到账", state: "current" },
              { title: "退款成功到账", state: "upcoming" },
            ]}
          />
        </div>

        <div className="card-healing p-4 text-[13px] leading-relaxed text-muted-foreground">
          退款说明：原路退回微信支付，1-3 个工作日到账。如超时未到账，请联系乐城陪诊客服协助核查。
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 border-t border-border bg-card px-4 py-3">
        <button
          type="button"
          onClick={() => setContactOpen(true)}
          className="h-12 w-full rounded-full border border-primary text-[15px] font-semibold text-primary"
        >
          联系客服
        </button>
      </div>
    </div>
  );
}

export function ReviewScreen({ orderId }: { orderId: string }) {
  const { pop, orders, submitReview, showToast } = usePrototype();
  const order = orders.find((o) => o.id === orderId) ?? orders[0]!;
  const [stars, setStars] = useState(5);
  const [text, setText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const labels: Record<number, string> = { 1: "很不满意", 2: "不太满意", 3: "一般", 4: "比较满意", 5: "非常满意" };

  const handleSubmit = () => {
    setSubmitting(true);
    window.setTimeout(() => {
      submitReview(order.id);
      setSubmitting(false);
      showToast("感谢您的评价");
      pop();
    }, 700);
  };

  return (
    <div className="flex h-full flex-col bg-background pt-11">
      <div className="bg-status-sage">
        <NavBar title="评价服务" onBack={pop} tone="teal" />
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        <div className="card-healing flex items-center gap-3 p-4">
          <div className={`flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold ${order.companionTone}`}>
            {order.companionInitials}
          </div>
          <div>
            <p className="text-[16px] font-bold text-ink">{order.companionName}</p>
            <p className="text-xs text-muted-foreground">{order.serviceName} · {order.hospitalName}</p>
          </div>
        </div>

        <div className="card-healing flex flex-col items-center p-5">
          <p className="mb-3 text-[15px] font-medium text-ink">请为本次陪诊服务打分</p>
          <StarRating value={stars} onChange={setStars} size={32} />
          <p className="mt-2 text-[14px] font-semibold text-primary">{labels[stars]}</p>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value.slice(0, 200))}
            rows={4}
            placeholder="说说这次服务的感受吧～"
            className="mt-4 w-full rounded-[14px] border border-border bg-background p-3.5 text-[15px] text-ink outline-none focus:border-primary"
          />
          <div className="mt-1 w-full text-right text-xs text-muted-foreground">{text.length}/200</div>
        </div>

        <button
          type="button"
          disabled={submitting}
          onClick={handleSubmit}
          className="bg-teal-hero flex h-12 w-full items-center justify-center gap-2 rounded-full text-[15px] font-semibold text-primary-foreground shadow-sm disabled:opacity-60"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          提交评价
        </button>
      </div>
    </div>
  );
}
