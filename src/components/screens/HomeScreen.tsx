import { useState } from "react";
import { Building2, ChevronRight, Copy, MapPin, Phone, Search, ShieldCheck, Sparkles } from "lucide-react";
import { LechengExperience } from "@/components/screens/LechengExperience";
import { HOSPITALS, MEDICAL_PROJECTS, SERVICE_PACKAGES } from "@/data/mock";
import { usePrototype } from "@/context/prototype-context";
import { BottomSheet, EmptyState, NavBar, StepTimeline } from "@/components/mini/SharedUI";

export function HomeScreen() {
  return <LechengExperience />;
}

export function ProjectDetailScreen({ projectId }: { projectId: string }) {
  const { pop, switchTab, setContactOpen, showToast } = usePrototype();
  const [consultOpen, setConsultOpen] = useState(false);
  const project = MEDICAL_PROJECTS.find((p) => p.id === projectId) ?? MEDICAL_PROJECTS[0]!;

  return (
    <div className="flex h-full flex-col bg-background pt-11">
      <div className="bg-status-sage">
        <NavBar title="项目介绍" onBack={pop} tone="teal" />
      </div>
      <div className="flex-1 overflow-y-auto pb-24">
        <div className="relative h-[196px] overflow-hidden rounded-b-[24px]">
          <img
            src={project.cover}
            alt={project.name}
            width={1088}
            height={608}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/75 via-ink/20 to-transparent p-4">
            <h2 className="text-[20px] font-bold text-primary-foreground">{project.name}</h2>
          </div>
        </div>

        <div className="space-y-3 p-4">
          <div className="card-healing p-4">
            <h3 className="text-[16px] font-bold text-ink">项目简介</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-foreground">{project.intro}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.audienceTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-teal-soft px-3 py-1 text-xs font-medium text-teal-dark"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="card-healing p-4">
            <h3 className="mb-3 text-[16px] font-bold text-ink">服务流程</h3>
            <StepTimeline
              steps={project.steps.map((s, idx) => ({
                title: s.title,
                desc: s.desc,
                state: idx === 0 ? "current" : "done",
              }))}
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-border bg-card px-4 py-3">
        <div>
          <span className="text-xs text-muted-foreground">服务费用</span>
          <p className="font-num text-[22px] font-bold leading-tight text-primary">
            ¥ {project.priceFrom} 起
          </p>
        </div>
        <button
          type="button"
          onClick={() => setConsultOpen(true)}
          className="bg-teal-hero h-12 rounded-full px-7 text-[15px] font-semibold text-primary-foreground shadow-sm"
        >
          预约咨询
        </button>
      </div>

      <BottomSheet open={consultOpen} onClose={() => setConsultOpen(false)} title="选择咨询方式">
        <div className="space-y-2.5">
          <a
            href="tel:4008206688"
            onClick={() => {
              setConsultOpen(false);
              showToast("正在拨打 400-820-6688");
            }}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-primary text-[15px] font-medium text-primary"
          >
            <Phone className="h-4 w-4" /> 电话拨打咨询
          </a>
          <button
            type="button"
            onClick={() => {
              setConsultOpen(false);
              setContactOpen(true);
            }}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-teal-soft text-[15px] font-medium text-teal-dark"
          >
            <Sparkles className="h-4 w-4" /> 在线客服咨询
          </button>
          <button
            type="button"
            onClick={() => {
              setConsultOpen(false);
              switchTab("companion");
            }}
            className="bg-teal-hero h-12 w-full rounded-full text-[15px] font-semibold text-primary-foreground"
          >
            去选择陪诊师
          </button>
        </div>
      </BottomSheet>
    </div>
  );
}

export function HospitalListScreen() {
  const { pop, push, city } = usePrototype();
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<"全部" | "三甲" | "三乙" | "社区">("全部");
  const [sortAsc, setSortAsc] = useState(true);

  const filtered = HOSPITALS.filter((h) => {
    const matchLevel = level === "全部" || h.level === level;
    const matchQuery =
      !query.trim() ||
      h.name.includes(query.trim()) ||
      h.departments.some((d) => d.includes(query.trim()));
    return matchLevel && matchQuery;
  }).sort((a, b) => (sortAsc ? a.distanceKm - b.distanceKm : b.distanceKm - a.distanceKm));

  return (
    <div className="flex h-full flex-col bg-background pt-11">
      <div className="bg-status-sage">
        <NavBar title="就医医院" onBack={pop} tone="teal" />
      </div>
      <div className="space-y-2.5 bg-card px-4 py-3 shadow-xs">
        <div className="flex h-11 items-center gap-2 rounded-full bg-muted px-3.5">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索医院名称"
            className="w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-muted-foreground"
          />
        </div>
        <div className="flex items-center justify-between gap-2">
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
            <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-ink">
              {city} ▾
            </span>
            {(["全部", "三甲", "三乙", "社区"] as const).map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => setLevel(lv)}
                className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  level === lv
                    ? "border-primary bg-teal-soft text-teal-dark"
                    : "border-border bg-card text-foreground"
                }`}
              >
                {lv}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setSortAsc((v) => !v)}
            className="shrink-0 text-xs font-medium text-primary"
          >
            距离 {sortAsc ? "↑" : "↓"}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3">
        <p className="mb-2 text-xs text-muted-foreground">找到 {filtered.length} 家医院</p>
        {filtered.length === 0 ? (
          <EmptyState
            message="没有找到相关医院，换个关键词试试"
            actionLabel="重置搜索"
            onAction={() => {
              setQuery("");
              setLevel("全部");
            }}
          />
        ) : (
          <div className="space-y-3">
            {filtered.map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => push({ name: "hospitalDetail", hospitalId: h.id })}
                className="card-healing flex w-full items-center gap-3 p-3.5 text-left transition-transform active:scale-[0.99]"
              >
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center self-start rounded-2xl bg-teal-soft text-teal-dark"
                >
                  <Building2 className="h-6 w-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-[16px] font-bold text-ink">{h.name}</span>
                    <span className="shrink-0 rounded-full bg-teal-soft px-2 py-0.5 text-[10px] font-medium text-teal-dark">
                      {h.level}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs text-muted-foreground">{h.address}</p>
                  <div className="mt-1.5 flex gap-1.5">
                    {h.departments.map((d) => (
                      <span
                        key={d}
                        className="rounded-md bg-muted px-2 py-0.5 text-[11px] text-foreground"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex shrink-0 flex-col items-end justify-between self-stretch">
                  <span className="font-num text-xs font-medium text-muted-foreground">
                    {h.distanceKm}km
                  </span>
                  <span className="rounded-full bg-teal-soft px-3 py-1 text-xs font-semibold text-teal-dark">
                    预约
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function HospitalDetailScreen({ hospitalId }: { hospitalId: string }) {
  const { pop, switchTab, setPreselectedHospitalId, showToast } = usePrototype();
  const hospital = HOSPITALS.find((h) => h.id === hospitalId) ?? HOSPITALS[0]!;

  return (
    <div className="flex h-full flex-col bg-background pt-11">
      <div className="bg-status-sage">
        <NavBar title="医院简介" onBack={pop} tone="teal" />
      </div>
      <div className="flex-1 overflow-y-auto pb-24">
        <img
          src={hospital.cover}
          alt={hospital.name}
          width={1088}
          height={608}
          className="h-[176px] w-full object-cover"
        />
        <div className="-mt-4 space-y-3 px-4">
          <div className="card-healing p-4">
            <h2 className="text-[20px] font-bold text-ink">{hospital.name}</h2>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-teal-soft px-2.5 py-0.5 text-xs font-medium text-teal-dark">
                {hospital.level}
              </span>
              {hospital.medicare && (
                <span className="inline-flex items-center gap-1 rounded-full bg-success-soft px-2.5 py-0.5 text-xs font-medium text-success">
                  <ShieldCheck className="h-3.5 w-3.5" /> 医保定点
                </span>
              )}
            </div>
            <div className="mt-3 flex items-center justify-between rounded-xl bg-muted/70 px-3 py-2.5">
              <span className="flex items-center gap-1.5 text-[13px] text-foreground">
                <MapPin className="h-4 w-4 text-primary" /> {hospital.address}
              </span>
              <button
                type="button"
                onClick={() => showToast("已复制医院地址")}
                className="inline-flex items-center gap-1 text-xs font-medium text-primary"
              >
                <Copy className="h-3.5 w-3.5" /> 复制
              </button>
            </div>
          </div>

          <div className="card-healing p-4">
            <h3 className="text-[16px] font-bold text-ink">医院介绍</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-foreground">{hospital.intro}</p>
            <h4 className="mt-3 text-xs font-semibold text-muted-foreground">科室特色</h4>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {hospital.departments.map((d) => (
                <span
                  key={d}
                  className="rounded-full bg-teal-soft/70 px-3 py-1 text-xs text-teal-dark"
                >
                  {d}
                </span>
              ))}
            </div>
          </div>

          <div className="card-healing flex items-center justify-between p-4">
            <div>
              <p className="text-xs text-muted-foreground">联系医院</p>
              <p className="font-num mt-0.5 text-[16px] font-semibold text-ink">{hospital.phone}</p>
            </div>
            <a
              href={`tel:${hospital.phone}`}
              onClick={() => showToast(`正在拨打 ${hospital.phone}`)}
              className="bg-teal-hero flex h-11 w-11 items-center justify-center rounded-full text-primary-foreground shadow-sm"
              aria-label="拨打医院电话"
            >
              <Phone className="h-5 w-5" />
            </a>
          </div>

          <div>
            <h3 className="mb-2 text-[16px] font-bold text-ink">该医院可预约服务</h3>
            <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1">
              {SERVICE_PACKAGES.slice(0, 2).map((svc) => (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => {
                    setPreselectedHospitalId(hospital.id);
                    switchTab("companion");
                  }}
                  className="card-healing w-[176px] shrink-0 p-3.5 text-left"
                >
                  <p className="text-[14px] font-bold text-ink">{svc.name}</p>
                  <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">{svc.desc}</p>
                  <p className="font-num mt-2 text-[18px] font-bold text-primary">¥{svc.price}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 border-t border-border bg-card px-4 py-3">
        <button
          type="button"
          onClick={() => {
            setPreselectedHospitalId(hospital.id);
            switchTab("companion");
            showToast(`已选中 ${hospital.name}`);
          }}
          className="bg-teal-hero h-12 w-full rounded-full text-[15px] font-semibold text-primary-foreground shadow-sm"
        >
          陪诊咨询
        </button>
      </div>
    </div>
  );
}
