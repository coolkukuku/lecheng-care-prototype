import type { ReactNode } from "react";
import { usePrototype } from "@/context/prototype-context";

type NavKey = "home" | "consult" | "events" | "mine";

function NavIcon({
  active,
  size = 24,
  children,
}: {
  active: boolean;
  size?: number;
  children: (active: boolean) => ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={size === 24 ? (active ? 1.9 : 1.4) : 1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children(active)}
    </svg>
  );
}

const icons: Record<NavKey, (active: boolean) => ReactNode> = {
  home: (active) => (
    <path
      d="M4 10.4 12 4l8 6.4V19.5a1 1 0 0 1-1 1h-4.6v-5.6H9.6v5.6H5a1 1 0 0 1-1-1z"
      fill={active ? "currentColor" : "none"}
    />
  ),
  consult: (active) => (
    <>
      <path
        d="M4.5 6.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v8.2a2 2 0 0 1-2 2h-6.2L7.5 19.8v-3.1h-1a2 2 0 0 1-2-2z"
        fill={active ? "currentColor" : "none"}
      />
      <path d="M8.8 10.6h6.4" stroke={active ? "var(--card)" : "currentColor"} />
    </>
  ),
  events: (active) => (
    <>
      <rect x="4" y="5.5" width="16" height="14.5" rx="2" fill={active ? "currentColor" : "none"} />
      <path d="M8 3.8v3.4M16 3.8v3.4" />
      <path d="M4 10h16" stroke={active ? "var(--card)" : "currentColor"} />
    </>
  ),
  mine: (active) => (
    <>
      <circle cx="12" cy="8.2" r="3.6" fill={active ? "currentColor" : "none"} />
      <path
        d={active ? "M5 20.2c.8-3.7 3.6-5.6 7-5.6s6.2 1.9 7 5.6z" : "M5 20.2c.8-3.7 3.6-5.6 7-5.6s6.2 1.9 7 5.6"}
        fill={active ? "currentColor" : "none"}
      />
    </>
  ),
};

const items: { key: NavKey; label: string }[] = [
  { key: "home", label: "首页" },
  { key: "consult", label: "咨询" },
  { key: "events", label: "活动" },
  { key: "mine", label: "我的" },
];

export function BottomTabBar() {
  const { rootTab, homeView, activeTab, stack, openPortalHome, switchTab, switchRootTab, push } = usePrototype();

  const current: NavKey =
    stack[stack.length - 1]?.name === "eventList"
      ? "events"
      : rootTab === "mine"
        ? "mine"
        : homeView === "channels" && activeTab === "companion"
          ? "consult"
          : "home";

  const go = (key: NavKey) => {
    if (key === current) return;
    if (key === "home") openPortalHome();
    else if (key === "mine") switchRootTab("mine");
    else if (key === "consult") switchTab("companion");
    else {
      openPortalHome();
      push({ name: "eventList" });
    }
  };

  return (
    <nav aria-label="主导航" className="lc-tabbar shrink-0 bg-white px-5 pb-1 pt-2">
      <ul
        className="flex h-[58px] items-center justify-around rounded-full border border-[var(--lc-border)] bg-white px-2"
        style={{ boxShadow: "var(--lc-shadow)" }}
      >
        {items.map(({ key, label }) => {
          const active = key === current;
          return (
            <li key={key}>
              <button
                type="button"
                onClick={() => go(key)}
                aria-current={active ? "page" : undefined}
                className={`flex h-[46px] w-16 flex-col items-center justify-center gap-0.5 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lc-accent)]/40 ${
                  active ? "bg-[#1aa3d9]/10 text-[var(--lc-accent)]" : "text-[var(--lc-text)]"
                }`}
              >
                <NavIcon active={false} size={21}>{icons[key]}</NavIcon>
                <span className="text-[10px] font-medium leading-none">{label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
