import { type ReactNode } from "react";
import {
  ChevronLeft,
  Star,
  Check,
  AlertCircle,
  Info,
  X,
  MessageCircle,
  Users,
  Link2,
} from "lucide-react";
const mascotTeal = "/prototype/src/assets/mascot-teal.png";
import type { OrderStatus, RootTabKey, TabKey } from "@/data/mock";
import { usePrototype } from "@/context/prototype-context";
import { Button } from "@/components/ui/button";

export function MolecularPattern({ tone = "light" }: { tone?: "light" | "lavender" | "mint" }) {
  const stroke =
    tone === "lavender"
      ? "oklch(0.59 0.078 235 / 0.12)"
      : tone === "mint"
        ? "oklch(0.45 0.077 199.45 / 0.18)"
        : "oklch(1 0 0 / 0.12)";
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute right-0 top-0 h-36 w-44 opacity-60"
      viewBox="0 0 200 160"
      fill="none"
    >
      <circle cx="152" cy="36" r="22" stroke={stroke} strokeWidth="1.5" />
      <circle cx="106" cy="64" r="14" stroke={stroke} strokeWidth="1.5" />
      <circle cx="168" cy="96" r="18" stroke={stroke} strokeWidth="1.5" />
      <circle cx="62" cy="34" r="9" stroke={stroke} strokeWidth="1.2" />
      <line x1="133" y1="48" x2="118" y2="57" stroke={stroke} strokeWidth="1.4" />
      <line x1="158" y1="58" x2="164" y2="78" stroke={stroke} strokeWidth="1.4" />
      <line x1="94" y1="56" x2="70" y2="39" stroke={stroke} strokeWidth="1.2" />
      <circle cx="152" cy="36" r="4" fill={stroke} />
      <circle cx="106" cy="64" r="3" fill={stroke} />
      <circle cx="168" cy="96" r="3.5" fill={stroke} />
    </svg>
  );
}

export function NavBar({
  title,
  onBack,
  right,
  tone = "teal",
}: {
  title: string;
  onBack?: () => void;
  right?: ReactNode;
  tone?: "teal" | "white" | "lavender";
}) {
  const isTeal = tone === "teal";
  return (
    <div
      className={`relative z-20 flex h-12 items-center justify-between px-4 pr-[94px] ${
        isTeal || tone === "lavender"
          ? "text-ink"
          : "bg-card/80 text-ink shadow-[0_1px_0_rgba(28,38,48,0.06)] backdrop-blur-xl"
      }`}
    >
      <div className="flex min-w-0 items-center gap-2.5">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="返回"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-card/90 text-ink shadow-[0_4px_14px_rgba(40,90,140,0.14)] ring-1 ring-black/5 transition-transform active:scale-95"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={2.2} />
          </button>
        )}
        <h1 className="truncate text-[18px] font-bold tracking-tight">{title}</h1>
      </div>
      {right && <div className="flex items-center gap-1.5">{right}</div>}
    </div>
  );
}

export function HomeTopTabs() {
  const { activeTab, switchTab, reports } = usePrototype();
  const abnormalCount = reports.reduce((acc, r) => acc + r.abnormalItems.length, 0);
  const isLavender = activeTab === "records";

  const tabs: { key: TabKey; label: string; badge?: ReactNode }[] = [
    { key: "home", label: "乐城介绍" },
    { key: "companion", label: "陪诊" },
    {
      key: "ai",
      label: "AI",
      badge: (
        <span className="ml-1 rounded-full bg-pink-accent px-1.5 py-[1px] text-[9px] font-bold leading-none text-primary-foreground">
          新
        </span>
      ),
    },
    {
      key: "records",
      label: "病历夹",
      badge:
        abnormalCount > 0 ? (
          <span className="ml-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[9px] font-bold leading-none text-destructive-foreground">
            {abnormalCount}
          </span>
        ) : null,
    },
  ];

  return (
    <header
      className={`relative z-30 shrink-0 transition-colors duration-200 ${
        isLavender ? "bg-lavender-soft text-ink" : "bg-status-sage text-ink"
      }`}
    >
      <div role="tablist" aria-label="首页顶部频道栏" className="grid grid-cols-4 gap-1 px-4">
        {tabs.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <Button
              key={tab.key}
              variant="ghost"
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => switchTab(tab.key)}
              className={`relative flex h-12 flex-col items-center justify-center rounded-none px-0 pb-3 pt-2 transition-colors motion-reduce:transition-none ${
                active
                  ? isLavender
                    ? "text-accent-foreground hover:bg-transparent"
                    : "text-ink hover:bg-transparent"
                  : "text-foreground hover:bg-card/10"
              }`}
            >
              <span
                className={`inline-flex items-center text-[14px] leading-none transition-all ${
                  active
                    ? isLavender
                      ? "font-bold text-accent-foreground"
                      : "font-bold text-ink"
                    : isLavender
                      ? "font-medium text-foreground"
                      : "font-medium text-ink"
                }`}
              >
                {tab.label}
                {tab.badge}
              </span>
              {active && <span aria-hidden="true" className={`absolute bottom-1 h-0.5 w-6 rounded-full ${isLavender ? "bg-accent-foreground" : "bg-ink"}`} />}
            </Button>
          );
        })}
      </div>
    </header>
  );
}

export function TabBar() {
  const { rootTab, switchRootTab } = usePrototype();

  const renderItem = (key: RootTabKey, label: string, icon: ReactNode) => {
    const active = rootTab === key;
    return (
      <Button
        key={key}
        variant="ghost"
        type="button"
        aria-current={active ? "page" : undefined}
        onClick={() => switchRootTab(key)}
        className="relative h-full min-w-0 flex-1 flex-col gap-1 rounded-lg px-0 py-1.5 hover:bg-transparent [&_svg]:size-7"
      >
        <span
          className={`relative flex h-9 w-16 items-center justify-center rounded-full border transition-colors motion-reduce:transition-none ${
            active
              ? "border-primary/15 bg-teal-soft text-primary shadow-navigation-inset"
              : "border-transparent text-muted-foreground"
          }`}
        >
          {icon}
        </span>
        <span className={`text-[13px] leading-none ${active ? "font-bold text-primary" : "font-medium text-muted-foreground"}`}>
          {label}
        </span>
      </Button>
    );
  };

  return (
    <nav
      aria-label="底部导航"
      className="relative z-30 flex h-[68px] shrink-0 items-center border-t border-border bg-card px-6 pb-1"
    >
      {renderItem("home", "首页", <NavigationIcon kind="home" active={rootTab === "home"} />)}
      {renderItem("mine", "我的", <NavigationIcon kind="mine" active={rootTab === "mine"} />)}
    </nav>
  );
}

function NavigationIcon({ kind, active }: { kind: RootTabKey; active: boolean }) {
  const fillClass = active ? "fill-brand" : "fill-muted";
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "home" ? (
        <>
          <path d="M6 13.5V25a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V13.5L16 5Z" className={fillClass} />
          <path d="M3.5 15 14.7 5.1a2 2 0 0 1 2.6 0L28.5 15" strokeWidth="2.4" />
          <path d="M13 27v-7a3 3 0 0 1 6 0v7" className="fill-card" />
          <path d="M16 10v4m-2-2h4" strokeWidth="2" />
        </>
      ) : (
        <>
          <circle cx="16" cy="10" r="5" className={fillClass} />
          <path d="M6.5 26c0-5.2 3.8-8 9.5-8s9.5 2.8 9.5 8a1 1 0 0 1-1 1h-17a1 1 0 0 1-1-1Z" className={fillClass} />
          <path d="M11.5 20.5 16 24l4.5-3.5" className="stroke-card" strokeWidth="2.2" />
        </>
      )}
    </svg>
  );
}

export function StatusBadge({ status }: { status: OrderStatus }) {
  const map: Record<OrderStatus, { label: string; cls: string }> = {
    pending_pay: { label: "待付款", cls: "bg-warning-soft text-warning" },
    pending_service: { label: "待服务", cls: "bg-teal-soft text-teal-dark" },
    in_service: { label: "服务中", cls: "bg-teal-soft text-teal-dark" },
    completed: { label: "已完成", cls: "bg-success-soft text-success" },
    cancelled: { label: "已取消", cls: "bg-muted text-muted-foreground" },
  };
  const item = map[status];
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${item.cls}`}>{item.label}</span>;
}

export function StarRating({
  value,
  onChange,
  size = 16,
}: {
  value: number;
  onChange?: (n: number) => void;
  size?: number;
}) {
  return (
    <div className="inline-flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          disabled={!onChange}
          onClick={() => onChange?.(n)}
          className={onChange ? "transition-transform active:scale-90" : "cursor-default"}
          aria-label={`${n} 星`}
        >
          <Star
            style={{ width: size, height: size }}
            className={n <= value ? "fill-primary text-primary" : "text-border"}
          />
        </button>
      ))}
    </div>
  );
}

export function StepTimeline({
  steps,
}: {
  steps: { title: string; time?: string; desc?: string; state: "done" | "current" | "upcoming" }[];
}) {
  return (
    <div className="space-y-0">
      {steps.map((s, idx) => {
        const isLast = idx === steps.length - 1;
        return (
          <div key={`${s.title}-${idx}`} className="relative flex gap-3 pb-4 last:pb-0">
            {!isLast && (
              <span
                className={`absolute left-[9px] top-5 h-[calc(100%-12px)] w-[2px] ${
                  s.state === "done" ? "bg-primary/50" : "bg-border"
                }`}
              />
            )}
            <div className="relative z-10 mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
              {s.state === "done" && (
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="h-2.5 w-2.5" strokeWidth={3} />
                </span>
              )}
              {s.state === "current" && (
                <span className="relative flex h-4 w-4 items-center justify-center">
                  <span className="absolute h-4 w-4 animate-ping rounded-full bg-primary/40" />
                  <span className="h-3 w-3 rounded-full bg-primary ring-2 ring-teal-soft" />
                </span>
              )}
              {s.state === "upcoming" && (
                <span className="h-3 w-3 rounded-full border-2 border-border bg-card" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className={`text-[14px] font-medium ${s.state === "upcoming" ? "text-muted-foreground" : "text-ink"}`}>
                  {s.title}
                </span>
                {s.time && <span className="font-num text-xs text-muted-foreground">{s.time}</span>}
              </div>
              {s.desc && <p className="mt-0.5 text-xs text-muted-foreground">{s.desc}</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function EmptyState({
  message,
  actionLabel,
  onAction,
}: {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
      <img src={mascotTeal} alt="小乐" width={1024} height={1024} loading="lazy" className="h-28 w-28 object-contain" />
      <p className="mt-3 text-[15px] text-muted-foreground">{message}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="glass-btn-primary mt-4 h-11 rounded-full px-6 text-[15px] font-medium text-primary-foreground transition-transform active:scale-95"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function BottomSheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="absolute inset-0 z-50 flex flex-col justify-end bg-ink/40 backdrop-blur-[2px] animate-in fade-in duration-150">
      <button type="button" aria-label="关闭弹层" className="flex-1 cursor-default" onClick={onClose} />
      <div className="max-h-[84%] overflow-y-auto rounded-t-[24px] bg-card px-4 pb-6 pt-3 shadow-2xl animate-in slide-in-from-bottom duration-200">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-border" />
        {title && (
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[17px] font-bold text-ink">{title}</h3>
            <button type="button" onClick={onClose} aria-label="关闭" className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

export function CenterDialog({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-ink/45 p-5 backdrop-blur-[2px] animate-in fade-in duration-150">
      <div className="w-full max-w-[320px] rounded-[20px] bg-card p-5 shadow-2xl animate-in zoom-in-95 duration-150">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-[17px] font-bold text-ink">{title}</h3>
          <button type="button" onClick={onClose} aria-label="关闭" className="text-muted-foreground">
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function ToastBanner() {
  const { toast } = usePrototype();
  if (!toast) return null;
  const icon =
    toast.kind === "success" ? (
      <Check className="h-4 w-4 text-success" />
    ) : toast.kind === "error" ? (
      <AlertCircle className="h-4 w-4 text-destructive" />
    ) : (
      <Info className="h-4 w-4 text-primary" />
    );
  return (
    <div className="pointer-events-none absolute left-1/2 top-14 z-[60] -translate-x-1/2 animate-in fade-in slide-in-from-top-2 duration-150">
      <div className="flex items-center gap-2 whitespace-nowrap rounded-full bg-ink/90 px-4 py-2 text-[13px] font-medium text-primary-foreground shadow-lg">
        {icon}
        <span>{toast.text}</span>
      </div>
    </div>
  );
}

export function ShareSheet() {
  const { shareOpen, setShareOpen, showToast } = usePrototype();
  return (
    <BottomSheet open={shareOpen} onClose={() => setShareOpen(false)} title="分享给好友">
      <div className="grid grid-cols-3 gap-3 py-2 text-center">
        {[
          { label: "微信好友", icon: <MessageCircle className="h-6 w-6 text-success" />, bg: "bg-success-soft" },
          { label: "微信群", icon: <Users className="h-6 w-6 text-primary" />, bg: "bg-teal-soft" },
          { label: "复制链接", icon: <Link2 className="h-6 w-6 text-accent-foreground" />, bg: "bg-lavender-soft" },
        ].map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => {
              setShareOpen(false);
              showToast(item.label === "复制链接" ? "已复制到剪贴板" : `已调起${item.label}分享`);
            }}
            className="flex flex-col items-center gap-2 rounded-2xl p-2 hover:bg-muted"
          >
            <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.bg}`}>{item.icon}</span>
            <span className="text-xs text-foreground">{item.label}</span>
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setShareOpen(false)}
        className="mt-3 h-11 w-full rounded-full bg-muted text-[15px] font-medium text-foreground"
      >
        取消
      </button>
    </BottomSheet>
  );
}
