import { useState } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronLeft,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { COMPANIONS, SERVICE_PACKAGES, type Companion } from "@/data/mock";
import { usePrototype } from "@/context/prototype-context";
import { BottomSheet } from "@/components/mini/SharedUI";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { AnimatedWordmark, EASE_OUT_EXPO, SpacedTitle } from "@/components/mini/LcMotion";

function formatPhone(phone: string) {
  return phone.replace(/^(\d{3})(\d{4})(\d{4})$/, "$1 $2 $3");
}

export function CompanionHomeScreen() {
  const {
    openPortalHome,
    push,
    setConsultCompanion,
    setServiceSheetCompanion,
    showToast,
  } = usePrototype();

  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [sortBy, setSortBy] = useState<"default" | "distance" | "rating">("default");

  const companions = [...COMPANIONS]
    .filter(
      (c) =>
        !query.trim() ||
        c.name.includes(query.trim()) ||
        c.role.includes(query.trim()) ||
        c.tags.some((t) => t.includes(query.trim())),
    )
    .sort((a, b) => {
      if (sortBy === "distance") return a.distanceKm - b.distanceKm;
      if (sortBy === "rating") return b.rating - a.rating || b.serviceCount - a.serviceCount;
      return 0;
    });

  return (
    <div className="lc-home min-h-full pb-6 pt-11">
      <div className="flex h-11 items-center px-3">
        <button
          type="button"
          onClick={openPortalHome}
          aria-label="返回首页"
          className="flex size-10 items-center justify-center rounded-full text-[var(--lc-text)] hover:bg-[var(--lc-border)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lc-accent)] focus-visible:ring-offset-2"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      </div>

      <header className="px-6 pt-4 text-center">
        <AnimatedWordmark text="Consult" sizeClass="text-[44px]" plusClass="size-[18px]" />
        <SpacedTitle className="mt-3 text-[22px] font-bold">咨询陪诊</SpacedTitle>
        <motion.p
          className="mt-2 text-[13px] leading-6 text-[var(--lc-text)]/60"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay: 0.55 }}
        >
          持证陪诊师 · 1对1全程就医陪护
        </motion.p>
      </header>

      <section className="relative mt-7 px-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-[22px] font-bold tracking-tight text-ink">专属陪诊师</h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {companions.length} 位持证在岗
            </p>
          </div>
          <button
            type="button"
            aria-label={searchOpen ? "关闭搜索" : "搜索陪诊师"}
            onClick={() => {
              setSearchOpen((prev) => {
                if (prev) setQuery("");
                return !prev;
              });
            }}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-card text-ink shadow-xs transition-colors active:bg-muted"
          >
            {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
          </button>
        </div>

        {searchOpen && (
          <div className="mt-3 flex h-11 items-center gap-2 rounded-full border border-border bg-card px-3.5 text-ink shadow-xs">
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索陪诊师姓名、专长或标签"
              className="w-full bg-transparent text-[14px] outline-none placeholder:text-muted-foreground"
            />
          </div>
        )}

        <div className="mt-3 flex items-center gap-2">
          {(
            [
              ["default", "综合推荐"],
              ["distance", "距离最近"],
              ["rating", "口碑最高"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSortBy(key)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                sortBy === key
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-muted-foreground"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-4 space-y-5">
          {companions.map((c) => (
            <article key={c.id} className="companion-list-card overflow-hidden">
              <Button
                variant="ghost"
                onClick={() => push({ name: "companionDetail", companionId: c.id })}
                aria-label={`查看${c.name}陪诊师主页`}
                className="companion-namecard group relative block h-[244px] w-full whitespace-normal rounded-none p-0 text-left hover:bg-transparent"
              >
                <img
                  src={c.avatar}
                  alt={`${c.name}陪诊师半身肖像`}
                  loading="lazy"
                  width={816}
                  height={816}
                  className="companion-namecard-portrait pointer-events-none absolute inset-y-0 right-0 h-full w-[61%] object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 companion-namecard-shade" />
                <div className="relative z-10 flex h-full w-[48%] flex-col items-start px-4 py-4">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-[25px] font-semibold leading-tight text-ink">{c.name}</h3>
                    <BadgeCheck className="h-4 w-4 text-primary" />
                  </div>
                  <p className="mt-2 text-[12px] font-normal leading-relaxed text-foreground">
                    {c.role.split(" · ").map((part) => <span key={part} className="block">{part}</span>)}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {c.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="rounded-full border border-primary/15 bg-card/80 px-2 py-0.5 text-[10px] font-medium text-primary">{tag}</span>
                    ))}
                  </div>
                  <div className="mt-auto flex items-end justify-between gap-2 text-ink">
                    <span className="text-[10px] font-medium text-muted-foreground">{c.online ? "在线可预约" : "可预约 · 待确认"}</span>
                    <div><p className="font-num text-[18px] font-semibold leading-none">{c.serviceCount}</p><p className="mt-1.5 text-[10px] font-normal text-muted-foreground">服务人次</p></div>
                    <div><p className="font-num text-[18px] font-semibold leading-none">{c.goodRate}<span className="text-[11px]">%</span></p><p className="mt-1.5 text-[10px] font-normal text-muted-foreground">好评率</p></div>
                  </div>
                </div>
              </Button>
              <div className="flex min-h-[64px] items-center justify-between gap-2 bg-card px-3.5 py-3">
                <Button asChild variant="ghost" className="h-10 min-w-0 gap-2 px-0 hover:bg-transparent">
                  <a href={`tel:${c.phone}`} onClick={() => showToast(`正在拨打 ${c.name} ${formatPhone(c.phone)}`)} aria-label={`拨打${c.name}联系电话 ${formatPhone(c.phone)}`}>
                    <Phone className="text-primary" />
                    <span className="font-num text-[14px] font-semibold text-ink">{formatPhone(c.phone)}</span>
                  </a>
                </Button>
                <div className="flex shrink-0 items-center gap-2">
                  <Button variant="ghost" size="icon" onClick={() => setConsultCompanion(c)} aria-label={`打开${c.name}微信联系信息`} title="微信联系" className="h-10 w-10 text-primary">
                    <MessageCircle aria-hidden="true" className="h-5 w-5" />
                  </Button>
                  <Button onClick={() => setServiceSheetCompanion({ companion: c })} className="h-10 gap-1.5 rounded-full px-3 text-xs shadow-none">
                    预约<ArrowUpRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </article>
          ))}

          {companions.length === 0 && (
            <div className="companion-list-card py-10 text-center text-sm text-muted-foreground">
              未找到匹配的陪诊师，请更换关键词试试
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export function CompanionDetailScreen({ companionId }: { companionId: string }) {
  const { pop, push, requireAuth, preselectedHospitalId } = usePrototype();
  const companion = COMPANIONS.find((c) => c.id === companionId) ?? COMPANIONS[0]!;
  const [selectedServiceId, setSelectedServiceId] = useState(SERVICE_PACKAGES[0]?.id ?? "");
  const selectedService = SERVICE_PACKAGES.find((service) => service.id === selectedServiceId);

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-background">
      <div className="relative h-[310px] shrink-0 overflow-hidden bg-muted">
        <img
          src={companion.avatar}
          alt={`${companion.name}陪诊师形象`}
          loading="eager"
          width={816}
          height={816}
          className="absolute inset-0 size-full object-cover object-[center_28%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-background" aria-hidden="true" />
        <button
          type="button"
          onClick={pop}
          aria-label="返回"
          className="absolute left-4 top-[52px] z-10 flex size-11 items-center justify-center rounded-full border border-border/60 bg-background/85 text-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
      </div>

      <main className="-mt-5 min-h-0 flex-1 overflow-y-auto rounded-t-[28px] bg-background px-5 pb-28 pt-6">
        <div className="mx-auto w-full max-w-2xl">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h1 className="text-[25px] font-bold tracking-tight text-foreground">{companion.name}</h1>
              <p className="mt-1 text-[14px] leading-5 text-muted-foreground">{companion.role}</p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-success-soft px-2.5 py-1 text-[11px] font-semibold text-success">
              <ShieldCheck className="size-3.5" aria-hidden="true" /> 持证在岗
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary">
              实名认证
            </span>
            <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-foreground">健康证</span>
            {companion.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-muted px-2.5 py-1 text-[11px] text-muted-foreground">
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-3 divide-x divide-border rounded-2xl bg-muted/50 py-3.5">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1">
                <Star className="size-3.5 fill-current text-amber-500" aria-hidden="true" />
                <span className="font-num text-[16px] font-bold text-foreground">{companion.rating}</span>
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">服务评分</p>
            </div>
            <div className="text-center">
              <p className="font-num text-[16px] font-bold text-foreground">{companion.serviceCount}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">服务人次</p>
            </div>
            <div className="text-center">
              <p className="font-num text-[16px] font-bold text-foreground">{companion.goodRate}%</p>
              <p className="mt-1 text-[11px] text-muted-foreground">好评率</p>
            </div>
          </div>

          <section className="mt-6">
            <h2 className="text-[17px] font-semibold text-foreground">个人介绍</h2>
            <p className="mt-2 text-[15px] leading-6 text-foreground/80">{companion.bio}</p>
            <div className="mt-3 flex items-start gap-2 text-[13px] leading-5 text-muted-foreground">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>服务区域：{companion.area}</span>
            </div>
          </section>

          <section className="mt-7 pb-2">
            <div className="flex items-end justify-between gap-3">
              <div>
                <h2 className="text-[17px] font-semibold text-foreground">服务项目</h2>
                <p className="mt-1 text-xs text-muted-foreground">根据本次就医需求选择陪护内容</p>
              </div>
              <span className="shrink-0 text-xs text-muted-foreground">{SERVICE_PACKAGES.length} 项服务</span>
            </div>

            <div className="mt-3 flex flex-col gap-2.5">
              {SERVICE_PACKAGES.map((service) => {
                const isSelected = selectedServiceId === service.id;

                return (
                  <button
                    key={service.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedServiceId(service.id)}
                    className={cn(
                      "w-full rounded-2xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                      isSelected ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/40",
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={cn(
                          "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border",
                          isSelected ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/30 bg-background",
                        )}
                        aria-hidden="true"
                      >
                        {isSelected && <Check className="size-3" strokeWidth={3} />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="text-[14px] font-semibold text-foreground">{service.name}</span>
                          <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                            {service.duration}
                          </span>
                        </span>
                        <span className="mt-1 block text-[12px] leading-5 text-muted-foreground">{service.desc}</span>
                      </span>
                      <span className="shrink-0 font-num text-[17px] font-bold text-primary">¥{service.price}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      <div className="absolute inset-x-0 bottom-0 z-20 flex items-center gap-3 border-t border-border bg-background/95 px-4 pb-3 pt-3 backdrop-blur">
        <a
          href={`tel:${companion.phone}`}
          aria-label={`拨打${companion.name}电话 ${formatPhone(companion.phone)}`}
          className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Phone className="size-5" aria-hidden="true" />
        </a>
        <button
          type="button"
          disabled={!selectedService}
          onClick={() => {
            if (!selectedService) return;
            requireAuth(() =>
              push({
                name: "confirmOrder",
                companionId: companion.id,
                serviceId: selectedService.id,
                ...(preselectedHospitalId ? { hospitalId: preselectedHospitalId } : {}),
              }),
            );
          }}
          className="h-12 flex-1 rounded-full bg-primary text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          立即预约{selectedService ? ` · ¥${selectedService.price}` : ""}
        </button>
      </div>
    </div>
  );
}

export function CompanionGlobalSheets() {
  const {
    consultCompanion,
    setConsultCompanion,
    serviceSheetCompanion,
    setServiceSheetCompanion,
    preselectedHospitalId,
    requireAuth,
    push,
    showToast,
  } = usePrototype();

  const [selectedSvcId, setSelectedSvcId] = useState<string>("svc-full");

  const activeServiceId = serviceSheetCompanion?.initialServiceId && selectedSvcId === "svc-full"
    ? serviceSheetCompanion.initialServiceId
    : selectedSvcId;
  const chosenPkg = SERVICE_PACKAGES.find((s) => s.id === activeServiceId) ?? SERVICE_PACKAGES[1]!;

  return (
    <>
      {/* P-03 Sheet A: Service Selection */}
      <BottomSheet
        open={!!serviceSheetCompanion}
        onClose={() => setServiceSheetCompanion(null)}
        title={`选择服务项目 · ${serviceSheetCompanion?.companion.name ?? ""}`}
      >
        <div className="space-y-2.5">
          {SERVICE_PACKAGES.map((svc) => {
            const checked = activeServiceId === svc.id;
            return (
              <button
                key={svc.id}
                type="button"
                onClick={() => setSelectedSvcId(svc.id)}
                className={`flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition-colors ${
                  checked ? "border-primary bg-teal-soft/70" : "border-border bg-card"
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                    checked ? "border-primary bg-primary text-primary-foreground" : "border-border"
                  }`}
                >
                  {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-semibold text-ink">{svc.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{svc.desc}</p>
                </div>
                <span className="font-num text-[18px] font-bold text-primary">¥{svc.price}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
          <div>
            <span className="text-xs text-muted-foreground">合计</span>
            <p className="font-num text-[22px] font-bold text-primary">¥{chosenPkg.price}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              const comp: Companion | undefined = serviceSheetCompanion?.companion;
              if (!comp) return;
              setServiceSheetCompanion(null);
              requireAuth(() =>
                push({
                  name: "confirmOrder",
                  companionId: comp.id,
                  serviceId: chosenPkg.id,
                  ...(preselectedHospitalId ? { hospitalId: preselectedHospitalId } : {}),
                }),
              );
            }}
            className="bg-teal-hero h-12 rounded-full px-8 text-[15px] font-semibold text-primary-foreground shadow-sm"
          >
            下一步
          </button>
        </div>
      </BottomSheet>

      {/* P-03 Sheet B: Online Consult */}
      <BottomSheet
        open={!!consultCompanion}
        onClose={() => setConsultCompanion(null)}
        title={`联系 ${consultCompanion?.name ?? ""}`}
      >
        {consultCompanion && (
          <div className="flex flex-col items-center text-center">
            <div className="flex h-[176px] w-[176px] flex-col items-center justify-center rounded-2xl border border-border bg-card p-4 shadow-xs">
              <span className="flex size-16 items-center justify-center rounded-full bg-teal-soft text-primary">
                <MessageCircle aria-hidden="true" className="size-9" strokeWidth={1.7} />
              </span>
              <span className="mt-3 text-[15px] font-semibold text-ink">长按添加微信</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">也可复制微信号后搜索添加</p>
            <button
              type="button"
              onClick={() => showToast("已复制微信号")}
              className="mt-2.5 inline-flex h-9 items-center gap-1.5 rounded-full bg-muted px-4 text-xs font-medium text-ink"
            >
              <Copy className="h-3.5 w-3.5 text-primary" /> 复制微信号 {consultCompanion.wechat}
            </button>

            <div className="mt-4 flex w-full items-center justify-between rounded-2xl bg-muted/70 px-4 py-3">
              <div className="text-left">
                <p className="font-num text-[16px] font-bold text-ink">{formatPhone(consultCompanion.phone)}</p>
                <p className="text-xs text-muted-foreground">服务时间 8:00 - 20:00</p>
              </div>
              <a
                href={`tel:${consultCompanion.phone}`}
                onClick={() => showToast(`正在拨打 ${consultCompanion.name}`)}
                className="bg-teal-hero flex h-11 w-11 items-center justify-center rounded-full text-primary-foreground"
                aria-label="拨打电话"
              >
                <Phone className="h-5 w-5" />
              </a>
            </div>

            <a
              href={`tel:${consultCompanion.phone}`}
              onClick={() => showToast(`正在拨打 ${consultCompanion.name}`)}
              className="bg-teal-hero mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full text-[15px] font-semibold text-primary-foreground"
            >
              <Phone className="h-4 w-4" /> 一键拨打
            </a>
          </div>
        )}
      </BottomSheet>
    </>
  );
}
