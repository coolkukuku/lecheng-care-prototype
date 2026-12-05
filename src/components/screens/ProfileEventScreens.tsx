import { useState } from "react";
import {
  Calendar,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Copy,
  FileCheck2,
  FolderHeart,
  Headphones,
  MapPin,
  Phone,
  QrCode,
  Share2,
  Shield,
  UploadCloud,
  UsersRound,
  Wallet,
} from "lucide-react";
const mascotTeal = "/prototype/src/assets/mascot-teal.png";
import { COMMISSIONS, COMMUNITY_EVENTS, INVITATIONS, type RegistrationStatus } from "@/data/mock";
import { usePrototype } from "@/context/prototype-context";
import { BottomSheet, EmptyState, MolecularPattern, NavBar } from "@/components/mini/SharedUI";
import { Button } from "@/components/ui/button";
import { SeatMeter, eventDateParts, useEventRegistered } from "@/components/screens/EventCenter";
import { FamilyInfoScreen } from "@/components/screens/FamilyInfoScreen";
import { motion } from "framer-motion";
import {
  AnimatedMeter,
  AnimatedWordmark,
  EASE_OUT_EXPO,
  SpacedTitle,
  TiltSurface,
  riseVariants,
  staggerVariants,
} from "@/components/mini/LcMotion";

export function ProfileScreen({ isRootTab = false }: { isRootTab?: boolean }) {
  const {
    openPortalHome,
    pop,
    push,
    switchTab,
    user,
    isLoggedIn,
    requireAuth,
    orders,
    registrations,
    setContactOpen,
  } = usePrototype();

  const pendingReg = registrations.filter((r) => r.status === "pending").length;
  const counts = {
    pending_pay: orders.filter((o) => o.status === "pending_pay").length,
    pending_service: orders.filter((o) => o.status === "pending_service").length,
    in_service: orders.filter((o) => o.status === "in_service").length,
    completed: orders.filter((o) => o.status === "completed").length,
  };

  const focusRing =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lc-accent)] focus-visible:ring-offset-2";

  const orderStats = [
    ["pending_pay", "待付款", counts.pending_pay],
    ["pending_service", "待服务", counts.pending_service],
    ["in_service", "服务中", counts.in_service],
    ["completed", "已完成", counts.completed],
  ] as const;

  const menu = [
    { icon: Calendar, label: "活动中心", grad: "var(--lc-grad-sky)", onClick: () => push({ name: "eventList" }) },
    {
      icon: ClipboardCheck,
      label: "我的报名",
      grad: "var(--lc-grad-indigo)",
      badge: pendingReg > 0 ? `${pendingReg} 条待审核` : null,
      onClick: () => push({ name: "myRegistrations" }),
    },
    { icon: FolderHeart, label: "我的病历夹", grad: "var(--lc-grad-mint)", onClick: () => switchTab("records") },
    {
      icon: UsersRound,
      label: "家庭信息",
      grad: "var(--lc-grad-sky)",
      onClick: () => requireAuth(() => push({ name: "profileEdit" })),
    },
    {
      icon: Shield,
      label: "用户与隐私协议",
      grad: "var(--lc-grad-mute)",
      onClick: () => push({ name: "agreement", kind: "user" }),
    },
    { icon: Headphones, label: "联系客服", grad: "var(--lc-grad-mint)", onClick: () => setContactOpen(true) },
  ];

  return (
    <main className="lc-home flex h-full flex-col pt-11">
      <div className="flex h-11 items-center px-3">
        <button
          type="button"
          onClick={isRootTab ? openPortalHome : pop}
          aria-label="返回"
          className={`flex size-10 items-center justify-center rounded-full text-[var(--lc-text)] hover:bg-[var(--lc-border)] ${focusRing}`}
        >
          <ChevronRight className="h-5 w-5 rotate-180" />
        </button>
      </div>
      <div className="no-scrollbar flex-1 overflow-y-auto px-6 pb-28">
        <header className="pt-4 text-center">
          <AnimatedWordmark text="Profile" sizeClass="text-[44px]" plusClass="size-[18px]" />
          <SpacedTitle className="mt-3 text-[22px] font-bold">个人中心</SpacedTitle>
        </header>

        <motion.div variants={staggerVariants(0.35)} initial="hidden" animate="visible" className="mt-7 flex flex-col gap-4">
          <TiltSurface label="个人资料" className="rounded-[28px]" background="linear-gradient(150deg,#38bdf8 0%,#0284c7 100%)" sheenDelay={1}>
            <div className="relative flex flex-col gap-6 p-5">
              <div className="flex items-start justify-between">
                <div className="flex size-[68px] items-center justify-center rounded-full border border-white/35 bg-white/20 text-[26px] font-semibold backdrop-blur-xl">
                  {isLoggedIn ? user.nickname.slice(0, 1) : "客"}
                </div>
                <span className="flex items-center gap-1.5 rounded-full border border-white/30 bg-white/20 px-3 py-1 text-[11px] backdrop-blur-xl">
                  <span aria-hidden="true" className="lc-heartbeat size-1.5 rounded-full bg-[#5eead4]" />
                  {isLoggedIn ? "已认证会员" : "未登录"}
                </span>
              </div>
              <div className="flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="lc-display text-[10px] tracking-[0.24em] text-white/80">LE CARE MEMBER</p>
                  <h2 className="mt-2 truncate text-[26px] font-semibold leading-tight tracking-wide">
                    {isLoggedIn ? user.nickname : "未登录用户"}
                  </h2>
                  <p className="lc-display mt-1.5 text-[13px] tracking-wider text-white/80">
                    {isLoggedIn ? user.phoneMasked : "登录后同步订单与报名"}
                  </p>
                </div>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => requireAuth(() => push({ name: "profileEdit" }))}
                  className={`h-10 shrink-0 rounded-full bg-white px-5 text-[13px] font-semibold text-[#0b1624] shadow-lg ${focusRing}`}
                >
                  {isLoggedIn ? "编辑资料" : "去登录"}
                </motion.button>
              </div>
            </div>
          </TiltSurface>

          <motion.section
            variants={riseVariants}
            aria-label="我的订单"
            className="rounded-[28px] bg-white p-5 shadow-[var(--lc-shadow)] ring-1 ring-[var(--lc-border)]"
          >
            <button
              type="button"
              onClick={() => push({ name: "orderList" })}
              className={`flex w-full items-center justify-between rounded-lg ${focusRing}`}
            >
              <span className="text-[17px] font-semibold">我的订单</span>
              <span className="flex items-center text-[12px] text-[var(--lc-text)]/55">
                全部订单 <ChevronRight className="h-4 w-4" />
              </span>
            </button>
            <div className="mt-4 grid grid-cols-4 gap-1">
              {orderStats.map(([key, label, count]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => push({ name: "orderList", initialTab: key })}
                  className={`flex flex-col items-center gap-1.5 rounded-2xl py-3 transition-colors hover:bg-[var(--lc-border)] ${focusRing}`}
                >
                  <span
                    className={`lc-display text-[28px] font-medium leading-none ${count > 0 ? "text-[var(--lc-accent)]" : "text-[var(--lc-text)]/35"}`}
                  >
                    {count}
                  </span>
                  <span className="text-[12px] text-[var(--lc-text)]/60">{label}</span>
                </button>
              ))}
            </div>
          </motion.section>

          <motion.ul
            variants={riseVariants}
            className="divide-y divide-[var(--lc-border)] overflow-hidden rounded-[28px] bg-white shadow-[var(--lc-shadow)] ring-1 ring-[var(--lc-border)]"
          >
            {menu.map(({ icon: Icon, label, grad, badge, onClick }) => (
              <li key={label}>
                <button
                  type="button"
                  onClick={onClick}
                  className={`flex h-16 w-full items-center gap-3.5 px-5 text-left transition-colors hover:bg-[var(--lc-border)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--lc-accent)]`}
                >
                  <span
                    aria-hidden="true"
                    className="flex size-9 shrink-0 items-center justify-center rounded-[12px] text-white shadow-sm"
                    style={{ background: grad }}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="flex-1 text-[15px] font-medium">{label}</span>
                  {badge && (
                    <span className="rounded-full bg-[#ff7a59] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                      {badge}
                    </span>
                  )}
                  <ChevronRight className="h-4 w-4 text-[var(--lc-text)]/35" />
                </button>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <p className="mt-6 text-center text-[11px] leading-5 text-[var(--lc-text)]/45">
          BenCare+ 本元健康 · 乐城智慧医养
        </p>
      </div>
    </main>
  );
}

export function ProfileEditScreen() {
  return <FamilyInfoScreen />;
}

export function AgreementScreen({ kind }: { kind: "user" | "privacy" }) {
  const { pop } = usePrototype();
  const title = kind === "user" ? "用户协议" : "隐私协议";
  return (
    <div className="flex h-full flex-col bg-card pt-11">
      <div className="bg-status-sage">
        <NavBar title={title} onBack={pop} tone="teal" />
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto p-5 text-[15px] leading-[1.8] text-foreground">
        <h2 className="text-[18px] font-bold text-ink">陪诊通微信小程序{title}</h2>
        <p>欢迎使用陪诊通（乐城智慧医养社区陪诊服务小程序）。本协议由您与陪诊通运营方共同缔结。</p>
        <p>1. 服务说明：平台提供持证陪诊预约、医院信息查询、个人病历夹管理及健康科普指标对比服务。AI 对比内容仅供参考，不构成医疗诊断或治疗依据。</p>
        <p>2. 隐私与病历保护：您上传的检查报告与就诊人信息均采用加密存储，仅用于您本人查看及授权陪诊服务。</p>
        <p>3. 取消与退款规则：仅待付款与待服务状态的订单支持取消或原路退款；陪诊师已到达医院进入服务中状态后，如有疑问请联系陪诊师或客服协调。</p>
      </div>
    </div>
  );
}

export function EventListScreen() {
  const { pop, push } = usePrototype();
  const isRegistered = useEventRegistered();
  const [filter, setFilter] = useState<"all" | "open" | "ended">("all");
  const events = [...COMMUNITY_EVENTS]
    .sort((a, b) => (a.status === b.status ? a.time.localeCompare(b.time) : a.status === "open" ? -1 : 1))
    .filter((ev) => filter === "all" || ev.status === filter);

  const tints = ["rgba(14,165,233,0.55)", "rgba(99,102,241,0.55)", "rgba(20,184,166,0.5)"];
  const focusRing =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lc-accent)] focus-visible:ring-offset-2";

  return (
    <main className="lc-home flex h-full flex-col pt-11">
      <div className="flex h-11 items-center px-3">
        <button
          type="button"
          onClick={pop}
          aria-label="返回"
          className={`flex size-10 items-center justify-center rounded-full text-[var(--lc-text)] hover:bg-[var(--lc-border)] ${focusRing}`}
        >
          <ChevronRight className="h-5 w-5 rotate-180" />
        </button>
      </div>
      <div className="no-scrollbar flex-1 overflow-y-auto px-6 pb-28">
        <header className="pt-4 text-center">
          <AnimatedWordmark text="Events" sizeClass="text-[44px]" plusClass="size-[18px]" />
          <SpacedTitle className="mt-3 text-[22px] font-bold">活动中心</SpacedTitle>
          <motion.p
            className="mt-2 text-[13px] leading-6 text-[var(--lc-text)]/60"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay: 0.55 }}
          >
            讲座 · 沙龙 · 开放日，与同伴一起养护健康
          </motion.p>
        </header>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay: 0.65 }}
          className="mx-auto mt-7 flex w-fit gap-1 rounded-full bg-[var(--lc-border)] p-1"
          role="tablist"
          aria-label="活动筛选"
        >
          {(
            [
              ["all", "全部"],
              ["open", "报名中"],
              ["ended", "往期回顾"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={filter === key}
              onClick={() => setFilter(key)}
              className={`relative rounded-full px-4 py-1.5 text-[13px] transition-colors duration-300 ${focusRing} ${
                filter === key ? "font-semibold text-[var(--lc-accent)]" : "text-[var(--lc-text)]/60"
              }`}
            >
              {filter === key && (
                <motion.span
                  layoutId="lc-event-filter-pill"
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-white shadow-sm"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{label}</span>
            </button>
          ))}
        </motion.div>

        <motion.div
          key={filter}
          variants={staggerVariants(filter === "all" ? 0.45 : 0.05)}
          initial="hidden"
          animate="visible"
          className="mt-6 flex flex-col gap-4"
        >
          {events.map((ev, i) => {
            const d = eventDateParts(ev.time);
            const registered = isRegistered(ev.id);
            const ended = ev.status !== "open";
            const taken = Math.max(0, ev.capacity - ev.remaining);
            const ratio = ev.capacity > 0 ? Math.min(1, taken / ev.capacity) : 1;
            const baseDelay = (filter === "all" ? 0.45 : 0.05) + i * 0.09;
            const featured = i === 0 && !ended;
            const almostFull = !ended && ev.remaining <= 10;
            const tint = ended ? "rgba(30,41,59,0.55)" : tints[i % tints.length]!;
            return (
              <TiltSurface
                key={ev.id}
                label={ev.title}
                className="rounded-[28px] border border-[var(--lc-border)] shadow-[0_14px_34px_-20px_rgba(2,132,199,0.4)]"
                background="#ffffff"
                sheenDelay={baseDelay + 0.6}
              >
                <button
                  type="button"
                  onClick={() => push({ name: "eventDetail", eventId: ev.id })}
                  aria-label={`查看${ev.title}详情`}
                  className={`absolute inset-0 z-10 rounded-[28px] ${focusRing}`}
                />

                <div className="pointer-events-none relative text-[var(--lc-text)]">
                  <div className={`relative overflow-hidden ${featured ? "h-[148px]" : "h-[108px]"}`}>
                    <motion.img
                      src={ev.cover}
                      alt=""
                      width={1088}
                      height={608}
                      className={`size-full object-cover ${ended ? "grayscale" : ""}`}
                      initial={{ scale: 1.12, opacity: 0 }}
                      animate={{ scale: 1, opacity: 0.88 }}
                      transition={{ duration: 1.2, ease: EASE_OUT_EXPO, delay: baseDelay }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{ background: "linear-gradient(to top, #ffffff 0%, rgba(255,255,255,0.55) 28%, rgba(255,255,255,0) 70%)" }}
                    />
                    <div className="absolute inset-x-4 top-4 flex items-start justify-between">
                      <span className="flex min-w-12 flex-col items-center rounded-2xl bg-white/90 px-3 py-1.5 shadow-sm backdrop-blur-md">
                        <span className="lc-display text-[22px] font-semibold leading-none">{d.day}</span>
                        <span className="lc-display mt-1 text-[9px] tracking-[0.2em] text-[var(--lc-text)]/60">{d.month}</span>
                      </span>
                      <span className="flex flex-col items-end gap-1.5">
                        <span className="flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium shadow-sm backdrop-blur-md">
                          {!ended && !registered && (
                            <span aria-hidden="true" className="lc-heartbeat size-1.5 rounded-full bg-[#14b8a6]" />
                          )}
                          {registered ? "已报名" : ended ? "已结束" : "报名中"}
                        </span>
                        {almostFull && (
                          <span className="rounded-full bg-[#ff7a59] px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white">
                            仅剩 {ev.remaining} 席
                          </span>
                        )}
                      </span>
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-1">
                    <p className="lc-display text-[10px] tracking-[0.2em] text-primary">
                      {ev.category} · {d.weekday} {d.clock}
                    </p>
                    <h3 className={`mt-1.5 font-semibold leading-tight tracking-wide text-balance ${featured ? "text-[22px]" : "text-[18px]"}`}>
                      {ev.title}
                    </h3>
                    <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[var(--lc-text)]/60">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{ev.place}</span>
                    </p>

                    <div className="mt-4 flex items-center gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] text-[var(--lc-text)]/60">
                          {ended ? (
                            "本场已结束"
                          ) : (
                            <>
                              剩余 <span className="lc-display text-[15px] font-semibold text-[var(--lc-text)]">{ev.remaining}</span> / {ev.capacity} 席
                            </>
                          )}
                        </p>
                        <AnimatedMeter ratio={ratio} delay={baseDelay + 0.35} tone="light" />
                      </div>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={() =>
                          push(registered && !ended ? { name: "myRegistrations" } : { name: "eventDetail", eventId: ev.id })
                        }
                        className={`bg-teal-hero pointer-events-auto relative z-20 h-10 shrink-0 rounded-full px-5 text-[13px] font-semibold text-primary-foreground ${focusRing}`}
                      >
                        {ended ? "查看回顾" : registered ? "我的报名" : "立即报名"}
                      </motion.button>
                    </div>
                  </div>
                </div>
              </TiltSurface>
            );
          })}
        </motion.div>

        <p role="note" className="mt-6 text-center text-[11px] leading-5 text-[var(--lc-text)]/45">
          演示活动与名额数据 · 非实时排期，报名状态以运营方正式通知为准
        </p>
      </div>
    </main>
  );
}

export function EventDetailScreen({ eventId }: { eventId: string }) {
  const { pop, push, requireAuth, setPosterOpen } = usePrototype();
  const [noticeOpen, setNoticeOpen] = useState(true);
  const isRegistered = useEventRegistered();
  const evIndex = Math.max(0, COMMUNITY_EVENTS.findIndex((e) => e.id === eventId));
  const ev = COMMUNITY_EVENTS[evIndex] ?? COMMUNITY_EVENTS[0]!;
  const d = eventDateParts(ev.time);
  const registered = isRegistered(ev.id);
  const ended = ev.status !== "open";
  const taken = Math.max(0, ev.capacity - ev.remaining);
  const ratio = ev.capacity > 0 ? Math.min(1, taken / ev.capacity) : 1;
  const gradients = ["var(--lc-grad-sky)", "var(--lc-grad-indigo)", "var(--lc-grad-mint)"];
  const focusRing =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lc-accent)] focus-visible:ring-offset-2";

  return (
    <main className="lc-home flex h-full flex-col pt-11">
      <div className="flex h-11 items-center justify-between px-3">
        <button
          type="button"
          onClick={pop}
          aria-label="返回"
          className={`flex size-10 items-center justify-center rounded-full text-[var(--lc-text)] hover:bg-[var(--lc-border)] ${focusRing}`}
        >
          <ChevronRight className="h-5 w-5 rotate-180" />
        </button>
        <span className="lc-display text-[11px] tracking-[0.3em] text-[var(--lc-text)]/50">EVENT DETAIL</span>
        <span className="size-10" aria-hidden="true" />
      </div>

      <div className="no-scrollbar flex-1 overflow-y-auto px-6 pb-32">
        <article
          aria-label={ev.title}
          className="lc-card relative mt-3 overflow-hidden rounded-[28px] p-6"
          style={{ background: ended ? "var(--lc-grad-mute)" : gradients[evIndex % gradients.length] }}
        >
          <span aria-hidden="true" className="absolute -right-12 -top-14 size-44 rounded-full bg-white/15" />
          <div className="relative flex items-start justify-between gap-4">
            <div className="flex flex-col">
              <span className="lc-display text-[44px] font-light leading-none">{d.day}</span>
              <span className="lc-display mt-1.5 text-[11px] tracking-[0.25em] text-white/75">
                {d.month} · {d.weekday}
              </span>
            </div>
            <span className="shrink-0 rounded-full bg-white/20 px-3 py-1 text-[12px]">
              {registered ? "已报名" : ended ? "已结束" : "报名中"}
            </span>
          </div>

          <p className="lc-display relative mt-6 text-[10px] tracking-[0.25em] text-white/75">{ev.category}</p>
          <h1 className="relative mt-2 text-[22px] font-medium leading-8 tracking-wide text-balance">{ev.title}</h1>

          <dl className="relative mt-5 flex flex-col gap-2 border-t border-white/25 pt-4 text-[13px] text-white/85">
            <div className="flex items-center gap-2">
              <dt className="sr-only">时间</dt>
              <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
              <dd>{ev.time}</dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="sr-only">地点</dt>
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <dd className="truncate">{ev.place}</dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="text-white/65">主讲</dt>
              <dd>{ev.speaker}</dd>
            </div>
          </dl>

          <div className="relative mt-5">
            <p className="text-[12px] text-white/80">
              {ended ? (
                "本场已结束"
              ) : (
                <>
                  剩余 <span className="lc-display text-[18px] font-medium text-white">{ev.remaining}</span> / {ev.capacity} 席
                </>
              )}
            </p>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/25" aria-hidden="true">
              <div className="h-full rounded-full bg-white" style={{ width: `${Math.round(ratio * 100)}%` }} />
            </div>
          </div>
        </article>

        <img
          src={ev.cover}
          alt={`${ev.title}活动场地`}
          width={1088}
          height={608}
          className="mt-4 aspect-[16/9] w-full rounded-[24px] object-cover"
        />

        <section className="mt-4 rounded-[24px] bg-[var(--lc-border)]/60 p-5" aria-labelledby="ev-intro">
          <p className="lc-display text-[10px] tracking-[0.25em] text-[var(--lc-accent)]">ABOUT</p>
          <h2 id="ev-intro" className="mt-1 text-[17px] font-bold tracking-wide">活动介绍</h2>
          <p className="mt-3 text-[14px] leading-7 text-[var(--lc-text)]/75">{ev.intro}</p>
        </section>

        <section className="mt-4 rounded-[24px] bg-[var(--lc-border)]/60 p-5">
          <button
            type="button"
            onClick={() => setNoticeOpen((v) => !v)}
            aria-expanded={noticeOpen}
            className={`flex w-full items-center justify-between rounded-xl text-left ${focusRing}`}
          >
            <span>
              <span className="lc-display block text-[10px] tracking-[0.25em] text-[var(--lc-accent)]">NOTICE</span>
              <span className="mt-1 block text-[17px] font-bold tracking-wide">报名须知</span>
            </span>
            <ChevronDown className={`h-5 w-5 text-[var(--lc-text)]/50 transition-transform ${noticeOpen ? "rotate-180" : ""}`} />
          </button>
          {noticeOpen && <p className="mt-3 text-[14px] leading-7 text-[var(--lc-text)]/75">{ev.notice}</p>}
        </section>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex gap-3 bg-white/90 px-6 pb-6 pt-3 backdrop-blur">
        <button
          type="button"
          onClick={() => setPosterOpen(true)}
          className={`flex h-12 items-center justify-center gap-1.5 rounded-full bg-[var(--lc-border)] px-5 text-[14px] font-semibold text-[var(--lc-text)] ${focusRing}`}
        >
          <Share2 className="h-4 w-4" /> 邀请海报
        </button>
        <button
          type="button"
          disabled={ended}
          onClick={() =>
            registered ? push({ name: "myRegistrations" }) : requireAuth(() => push({ name: "eventRegister", eventId: ev.id }))
          }
          className={`h-12 flex-1 rounded-full text-[15px] font-semibold text-white shadow-lg disabled:opacity-50 disabled:shadow-none ${focusRing}`}
          style={{ background: ended ? "var(--lc-grad-mute)" : gradients[evIndex % gradients.length] }}
        >
          {ended ? "本场已结束" : registered ? "查看我的报名" : "立即报名"}
        </button>
      </div>
    </main>
  );
}

export function EventRegisterScreen({ eventId }: { eventId: string }) {
  const { pop, push, user, addRegistration, addReport, showToast } = usePrototype();
  const ev = COMMUNITY_EVENTS.find((e) => e.id === eventId) ?? COMMUNITY_EVENTS[0]!;
  const [name, setName] = useState(user.nickname);
  const [roomNo, setRoomNo] = useState("3栋 502");
  const [phone, setPhone] = useState(user.phone);
  const [demand, setDemand] = useState("");
  const [attached, setAttached] = useState(true);
  const [err, setErr] = useState("");

  const handleSubmit = () => {
    if (!name.trim() || !roomNo.trim() || !/^1\d{10}$/.test(phone.trim())) {
      setErr("请完整填写姓名、房号及 11 位联系电话");
      return;
    }
    addRegistration({
      eventId: ev.id,
      eventTitle: ev.title,
      cover: ev.cover,
      name: name.trim(),
      roomNo: roomNo.trim(),
      phone: phone.trim(),
      demand: demand.trim() || "参加活动并咨询健康问题",
      attachments: attached ? ["近期体检血脂报告.pdf"] : [],
    });
    if (attached) {
      addReport({
        title: "活动报名体检报告",
        type: "体检报告",
        reportDate: "2026-11-30",
        source: "活动报名归档",
        pages: 2,
        abnormalItems: [],
      });
    }
    showToast("报名成功，报告已自动归档至病历夹");
    push({ name: "myRegistrations" });
  };

  const evIndex = Math.max(0, COMMUNITY_EVENTS.findIndex((e) => e.id === ev.id));
  const gradient = ["var(--lc-grad-sky)", "var(--lc-grad-indigo)", "var(--lc-grad-mint)"][evIndex % 3];
  const d = eventDateParts(ev.time);
  const focusRing =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lc-accent)] focus-visible:ring-offset-2";
  const fieldCls =
    "mt-2 w-full rounded-2xl bg-white px-4 text-[15px] text-[var(--lc-text)] placeholder:text-[var(--lc-text)]/35 outline-none ring-1 ring-transparent transition focus:ring-[var(--lc-accent)]";

  return (
    <main className="lc-home flex h-full flex-col pt-11">
      <div className="flex h-11 items-center justify-between px-3">
        <button
          type="button"
          onClick={pop}
          aria-label="返回"
          className={`flex size-10 items-center justify-center rounded-full text-[var(--lc-text)] hover:bg-[var(--lc-border)] ${focusRing}`}
        >
          <ChevronRight className="h-5 w-5 rotate-180" />
        </button>
        <span className="lc-display text-[11px] tracking-[0.3em] text-[var(--lc-text)]/50">REGISTRATION</span>
        <span className="size-10" aria-hidden="true" />
      </div>

      <div className="no-scrollbar flex-1 overflow-y-auto px-6 pb-32">
        <header className="mt-2 flex flex-col items-center text-center">
          <h1 className="text-[22px] font-bold tracking-[0.2em] text-[var(--lc-text)]">活动报名</h1>
          <p className="mt-2 text-[13px] text-[var(--lc-text)]/55">填写信息，名额确认后将短信通知您</p>
        </header>

        <article
          aria-label={`报名活动：${ev.title}`}
          className="lc-card relative mt-6 flex items-center gap-4 overflow-hidden rounded-[24px] p-5"
          style={{ background: gradient }}
        >
          <span aria-hidden="true" className="absolute -right-10 -top-12 size-32 rounded-full bg-white/15" />
          <div className="relative flex shrink-0 flex-col items-center border-r border-white/30 pr-4">
            <span className="lc-display text-[32px] font-light leading-none">{d.day}</span>
            <span className="lc-display mt-1 text-[10px] tracking-[0.25em] text-white/75">{d.month}</span>
          </div>
          <div className="relative min-w-0 flex-1">
            <p className="text-[15px] font-medium leading-6 text-balance">{ev.title}</p>
            <p className="mt-1.5 flex items-center gap-1 text-[12px] text-white/80">
              <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{ev.time}</span>
            </p>
            <p className="mt-1 flex items-center gap-1 text-[12px] text-white/80">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{ev.place}</span>
            </p>
          </div>
        </article>

        <section aria-labelledby="reg-info" className="mt-4 rounded-[24px] bg-[var(--lc-border)]/60 p-5">
          <p className="lc-display text-[10px] tracking-[0.25em] text-[var(--lc-accent)]">YOUR INFO</p>
          <h2 id="reg-info" className="mt-1 text-[17px] font-bold tracking-wide">报名信息</h2>

          <div className="mt-4 flex flex-col gap-4">
            <div>
              <label htmlFor="reg-name" className="text-[13px] text-[var(--lc-text)]/65">
                姓名 <span className="text-[var(--lc-accent)]">*</span>
              </label>
              <input id="reg-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={`${fieldCls} h-12`} />
            </div>
            <div>
              <label htmlFor="reg-room" className="text-[13px] text-[var(--lc-text)]/65">
                乐城社区房号 <span className="text-[var(--lc-accent)]">*</span>
              </label>
              <input id="reg-room" value={roomNo} onChange={(e) => setRoomNo(e.target.value)} placeholder="如：3栋 502" className={`${fieldCls} h-12`} />
            </div>
            <div>
              <label htmlFor="reg-phone" className="text-[13px] text-[var(--lc-text)]/65">
                联系电话 <span className="text-[var(--lc-accent)]">*</span>
              </label>
              <input id="reg-phone" value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" className={`${fieldCls} lc-display h-12 tracking-wider`} />
            </div>
            <div>
              <label htmlFor="reg-demand" className="text-[13px] text-[var(--lc-text)]/65">健康咨询需求</label>
              <textarea id="reg-demand" value={demand} onChange={(e) => setDemand(e.target.value)} rows={3} placeholder="填写想向专家咨询的问题" className={`${fieldCls} resize-none py-3 leading-6`} />
            </div>
          </div>
        </section>

        <section aria-labelledby="reg-report" className="mt-4 rounded-[24px] bg-[var(--lc-border)]/60 p-5">
          <p className="lc-display text-[10px] tracking-[0.25em] text-[var(--lc-accent)]">REPORT</p>
          <h2 id="reg-report" className="mt-1 text-[17px] font-bold tracking-wide">检查报告</h2>
          <button
            type="button"
            onClick={() => setAttached((v) => !v)}
            aria-pressed={attached}
            className={`mt-4 flex w-full items-center gap-3 rounded-2xl p-4 text-left transition ${
              attached ? "bg-white ring-1 ring-[var(--lc-accent)]" : "border border-dashed border-[var(--lc-text)]/20 bg-white/60"
            } ${focusRing}`}
          >
            <span
              className="flex size-10 shrink-0 items-center justify-center rounded-full text-white"
              style={{ background: attached ? gradient : "var(--lc-grad-mute)" }}
              aria-hidden="true"
            >
              {attached ? <FileCheck2 className="h-5 w-5" /> : <UploadCloud className="h-5 w-5" />}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[14px] font-medium text-[var(--lc-text)]">
                {attached ? "近期体检血脂报告.pdf" : "点击上传检查报告"}
              </span>
              <span className="mt-0.5 block text-[12px] text-[var(--lc-text)]/50">
                {attached ? "已附带 · 轻触可移除" : "自动归档至病历夹"}
              </span>
            </span>
          </button>
          <p className="mt-3 text-[12px] leading-5 text-[var(--lc-text)]/50">上传的报告将自动归档至「病历夹」，方便复诊查阅</p>
        </section>

        {err && (
          <p role="alert" className="mt-4 text-center text-[13px] text-destructive">
            {err}
          </p>
        )}
      </div>

      <div className="absolute inset-x-0 bottom-0 bg-white/90 px-6 pb-6 pt-3 backdrop-blur">
        <button
          type="button"
          onClick={handleSubmit}
          className={`h-12 w-full rounded-full text-[15px] font-semibold tracking-widest text-white shadow-lg ${focusRing}`}
          style={{ background: gradient }}
        >
          提交报名
        </button>
      </div>
    </main>
  );
}

export function MyRegistrationsScreen() {
  const { pop, push, registrations } = usePrototype();
  const [filter, setFilter] = useState<"all" | RegistrationStatus>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = filter === "all" ? registrations : registrations.filter((r) => r.status === filter);
  const badgeMap: Record<RegistrationStatus, { label: string; cls: string }> = {
    pending: { label: "待审核", cls: "bg-warning-soft text-warning" },
    accepted: { label: "已受理", cls: "bg-teal-soft text-teal-dark" },
    completed: { label: "已完成", cls: "bg-success-soft text-success" },
  };

  return (
    <div className="flex h-full flex-col bg-background pt-11">
      <div className="bg-status-sage">
        <NavBar title="我的报名" onBack={pop} tone="teal" />
      </div>
      <div className="flex gap-2 bg-card px-4 py-2.5 shadow-xs">
        {(
          [
            ["all", "全部"],
            ["pending", "待审核"],
            ["accepted", "已受理"],
            ["completed", "已完成"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              filter === key ? "bg-teal-soft text-teal-dark font-semibold" : "text-muted-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {filtered.length === 0 ? (
          <EmptyState message="还没有报名记录" actionLabel="去看看活动" onAction={() => push({ name: "eventList" })} />
        ) : (
          filtered.map((reg) => {
            const b = badgeMap[reg.status];
            const open = expandedId === reg.id;
            return (
              <div key={reg.id} className="card-healing p-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[15px] font-bold text-ink">{reg.eventTitle}</p>
                  <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${b.cls}`}>{b.label}</span>
                </div>
                <p className="font-num mt-1 text-xs text-muted-foreground">提交时间：{reg.createdAt}</p>
                <p className="mt-1 text-[11px] leading-5 text-muted-foreground">状态说明：{reg.status === "pending" ? "等待活动运营方审核，结果以正式通知为准。" : reg.status === "accepted" ? "演示状态为已受理，请以运营方确认信息为准。" : "演示状态为已完成，活动参与记录以现场核验为准。"}</p>
                {reg.adminNote && (
                  <p className="mt-2 rounded-xl bg-teal-soft/70 px-3 py-2 text-xs text-teal-dark">
                    处理备注：{reg.adminNote}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => setExpandedId(open ? null : reg.id)}
                  className="mt-2.5 inline-flex items-center text-xs font-medium text-primary"
                >
                  {open ? "收起详情" : "报名详情"} <ChevronRight className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-90" : ""}`} />
                </button>
                {open && (
                  <div className="mt-2 space-y-1 border-t border-border pt-2 text-xs text-muted-foreground">
                    <p>报名人：{reg.name} · 房号：{reg.roomNo}</p>
                    <p>需求：{reg.demand}</p>
                    {reg.attachments.length > 0 && <p className="text-teal-dark">附件：{reg.attachments.join("、")}（已归档至病历夹）</p>}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export function InvitationsScreen() {
  const { pop, push, setPosterOpen } = usePrototype();
  return (
    <div className="flex h-full flex-col bg-background pt-11">
      <div className="bg-status-sage">
        <NavBar title="我的邀请记录" onBack={pop} tone="teal" />
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto p-4 pb-24">
        <div className="grid grid-cols-3 gap-2.5">
          {[
            ["已邀请", "5 人"],
            ["已报名", "3 人"],
            ["待打款", "¥240"],
          ].map(([label, val]) => (
            <div key={label} className="card-healing p-3 text-center">
              <p className="font-num text-[20px] font-bold text-primary">{val}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between px-1">
          <h3 className="text-[15px] font-bold text-ink">已绑定好友</h3>
          <button type="button" onClick={() => push({ name: "commissions" })} className="text-xs font-semibold text-primary">
            查看分销明细 &gt;
          </button>
        </div>

        <div className="space-y-2.5">
          {INVITATIONS.map((inv) => (
            <div key={inv.id} className="card-healing flex items-center justify-between p-4">
              <div>
                <p className="text-[15px] font-bold text-ink">{inv.name}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{inv.event}</p>
                <p className="font-num mt-0.5 text-[11px] text-muted-foreground">绑定时间：{inv.time}</p>
              </div>
              <span className="rounded-full bg-teal-soft px-2.5 py-0.5 text-xs font-semibold text-teal-dark">
                {inv.status}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 border-t border-border bg-card px-4 py-3">
        <button type="button" onClick={() => setPosterOpen(true)} className="bg-teal-hero h-12 w-full rounded-full text-[15px] font-semibold text-primary-foreground">
          生成专属邀请海报
        </button>
      </div>
    </div>
  );
}

export function CommissionsScreen() {
  const { pop } = usePrototype();
  const [tab, setTab] = useState<"all" | "pending" | "paid">("all");
  const filtered = tab === "all" ? COMMISSIONS : COMMISSIONS.filter((c) => c.status === tab);

  return (
    <div className="flex h-full flex-col bg-background pt-11">
      <div className="bg-status-sage">
        <NavBar title="分销明细" onBack={pop} tone="teal" />
      </div>
      <div className="flex gap-2 bg-card px-4 py-2.5 shadow-xs">
        {(
          [
            ["all", "全部"],
            ["pending", "待打款"],
            ["paid", "已打款"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`rounded-full px-3.5 py-1 text-xs font-medium ${
              tab === key ? "bg-teal-soft text-teal-dark font-semibold" : "text-muted-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        <div className="flex items-center gap-2 rounded-2xl bg-teal-soft/75 p-3 text-xs text-teal-dark">
          <Wallet className="h-4 w-4 shrink-0" />
          <span>佣金由平台线下打款，每月 10 日结算；系统仅提供明细与打款状态</span>
        </div>
        {filtered.map((c) => (
          <div key={c.id} className="card-healing flex items-center justify-between p-4">
            <div>
              <p className="text-[14px] font-bold text-ink">{c.orderText}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">被邀请人：{c.invitee} · {c.date}</p>
            </div>
            <div className="text-right">
              <p className="font-num text-[18px] font-bold text-primary">¥{c.amount}.00</p>
              <span
                className={`mt-0.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  c.status === "pending" ? "bg-warning-soft text-warning" : "bg-success-soft text-success"
                }`}
              >
                {c.status === "pending" ? "待打款" : "已打款"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ContactAndPosterSheets() {
  const { contactOpen, setContactOpen, posterOpen, setPosterOpen, showToast } = usePrototype();

  return (
    <>
      <BottomSheet open={contactOpen} onClose={() => setContactOpen(false)} title="乐城陪诊客服">
        <div className="space-y-3">
          <div className="flex items-center justify-between rounded-2xl bg-muted/70 p-4">
            <div>
              <p className="text-xs text-muted-foreground">24 小时服务热线</p>
              <p className="font-num mt-0.5 text-[18px] font-bold text-ink">400-820-6688</p>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" /> 人工在线 08:00 - 21:00
              </p>
            </div>
            <a
              href="tel:4008206688"
              onClick={() => showToast("正在拨打客服热线")}
              className="bg-teal-hero flex h-11 w-11 items-center justify-center rounded-full text-primary-foreground"
            >
              <Phone className="h-5 w-5" />
            </a>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-muted/70 px-4 py-3.5">
            <div>
              <p className="text-xs text-muted-foreground">官方客服微信号</p>
              <p className="mt-0.5 text-[15px] font-semibold text-ink">lecheng_peizhen</p>
            </div>
            <button
              type="button"
              onClick={() => showToast("已复制客服微信号")}
              className="inline-flex h-9 items-center gap-1 rounded-full bg-teal-soft px-3.5 text-xs font-semibold text-teal-dark"
            >
              <Copy className="h-3.5 w-3.5" /> 复制
            </button>
          </div>
        </div>
      </BottomSheet>

      <BottomSheet open={posterOpen} onClose={() => setPosterOpen(false)} title="专属邀请海报">
        <div className="bg-teal-hero relative overflow-hidden rounded-[20px] p-5 text-primary-foreground">
          <MolecularPattern />
          <div className="relative z-10 flex items-center gap-3">
            <img src={mascotTeal} alt="小乐" width={1024} height={1024} className="h-16 w-16 object-contain" />
            <div>
              <p className="text-[17px] font-bold">张阿姨邀请您加入乐城健康活动</p>
            </div>
          </div>
          <div className="relative z-10 mt-4 flex items-center justify-between rounded-2xl bg-card p-3.5 text-ink">
            <div>
              <p className="text-[14px] font-bold">陪诊通 · 乐城智慧医养</p>
              <p className="mt-0.5 text-xs text-muted-foreground">长按识别小程序码立即报名</p>
            </div>
            <QrCode className="h-14 w-14 text-teal-dark" />
          </div>
        </div>
        <div className="mt-4 flex gap-2.5">
          <button
            type="button"
            onClick={() => {
              setPosterOpen(false);
              showToast("海报已保存到手机相册");
            }}
            className="bg-teal-hero h-12 flex-1 rounded-full text-[15px] font-semibold text-primary-foreground"
          >
            保存到相册
          </button>
        </div>
      </BottomSheet>
    </>
  );
}
