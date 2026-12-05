import { Check, Palette } from "lucide-react";
const bencareLogoAsset = { url: "/prototype/src/assets/bencare-logo-white.png" };
export interface LogoBgPreset {
  id: string;
  label: string;
  value: string;
  preview: string;
}

export const LOGO_BG_PRESETS: LogoBgPreset[] = [
  {
    id: "sage-green",
    label: "清爽青碧",
    value: "var(--brand)",
    preview: "var(--brand)",
  },
  {
    id: "warm-apricot",
    label: "暖阳杏色",
    value: "oklch(0.66 0.112 45)",
    preview: "#D08055",
  },
  {
    id: "calm-blue",
    label: "安心医蓝",
    value: "oklch(0.59 0.078 235)",
    preview: "#4A7DB0",
  },
  {
    id: "bencare-blue",
    label: "本元经典蓝",
    value: "#00A0EA",
    preview: "#00A0EA",
  },
  {
    id: "deep-ink",
    label: "沉稳墨灰",
    value: "oklch(0.36 0.018 165)",
    preview: "#3B4A45",
  },
];

export function resolveLogoBackground(logoBg: string): string {
  const found = LOGO_BG_PRESETS.find((p) => p.id === logoBg);
  if (found) return found.value;
  if (logoBg.startsWith("#") || logoBg.startsWith("oklch") || logoBg.startsWith("rgb")) {
    return logoBg;
  }
  return LOGO_BG_PRESETS[0]?.value ?? "var(--brand)";
}

export function BrandLogoBadge({
  logoBg,
  size = "sm",
  className = "",
}: {
  logoBg: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const bg = resolveLogoBackground(logoBg);
  const sizeCls =
    size === "lg"
      ? "h-14 px-5 rounded-[20px]"
      : size === "md"
        ? "h-10 px-3.5 rounded-[14px]"
        : "h-7 px-2.5 rounded-full";
  const imgCls = size === "lg" ? "h-6" : size === "md" ? "h-4" : "h-3";

  return (
    <span
      style={{ background: bg }}
      className={`inline-flex items-center justify-center border border-primary-foreground/25 shadow-xs transition-colors duration-200 ${sizeCls} ${className}`}
    >
      <img
        src={bencareLogoAsset.url}
        alt="BenCare+ 本元健康"
        className={`w-auto object-contain ${imgCls}`}
      />
    </span>
  );
}

export function LogoBgPicker({
  value,
  onChange,
  tone = "light",
}: {
  value: string;
  onChange: (next: string) => void;
  tone?: "light" | "glass";
}) {
  const isCustom = !LOGO_BG_PRESETS.some((p) => p.id === value);

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {LOGO_BG_PRESETS.map((preset) => {
        const active = value === preset.id;
        return (
          <button
            key={preset.id}
            type="button"
            title={preset.label}
            aria-label={`Logo背景色：${preset.label}`}
            onClick={() => onChange(preset.id)}
            style={{ background: preset.preview }}
            className={`relative flex h-7 w-7 items-center justify-center rounded-full border transition-transform active:scale-90 ${
              active
                ? "scale-110 border-primary-foreground ring-2 ring-primary/40"
                : "border-primary-foreground/45 opacity-90 hover:opacity-100"
            }`}
          >
            {active && <Check className="h-3.5 w-3.5 text-primary-foreground drop-shadow-xs" strokeWidth={3} />}
          </button>
        );
      })}
      <label
        title="自定义 Logo 背景色"
        className={`relative flex h-7 cursor-pointer items-center gap-1 rounded-full px-2.5 text-[11px] font-medium transition-colors ${
          tone === "glass"
            ? "border border-border bg-muted text-foreground"
            : "border border-border bg-muted text-foreground"
        } ${isCustom ? "ring-2 ring-primary/40" : ""}`}
      >
        <Palette className="h-3 w-3" />
        <span>自选</span>
        <input
          type="color"
          aria-label="自定义 Logo 背景色"
          value={value.startsWith("#") ? value : "#00A0EA"}
          onChange={(e) => onChange(e.target.value)}
          className="sr-only"
        />
      </label>
    </div>
  );
}

export function SplashWordmark() {
  return (
    <span role="img" aria-label="乐城陪诊，Le Care+" className="splash-wordmark">
      <span className="splash-wordmark-en">Le Care<sup>+</sup></span>
      <span className="splash-wordmark-rule" aria-hidden="true" />
      <span className="splash-wordmark-cn">乐城陪诊</span>
    </span>
  );
}
