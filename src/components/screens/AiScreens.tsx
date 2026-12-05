import { useLayoutEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CalendarDays,
  ChevronLeft,
  Check,
  ChevronRight,
  FileText,
  Info,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
const mascotTeal = "/prototype/src/assets/mascot-teal.png";
import { AI_COMPARE_ROWS, AI_TREND_SERIES } from "@/data/mock";
import { usePrototype } from "@/context/prototype-context";
import { EmptyState, MolecularPattern, NavBar } from "@/components/mini/SharedUI";

const REPORT_TYPES = ["全部", "血常规", "生化", "影像", "体检报告", "病历", "其他"] as const;

export function AiLibraryScreen() {
  const { reports, push, pop, openPortalHome, stack } = usePrototype();
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<(typeof REPORT_TYPES)[number]>("全部");
  const [selectedIds, setSelectedIds] = useState<string[]>(["rep-1", "rep-4"]);

  const filtered = reports.filter((r) => {
    const matchType = typeFilter === "全部" || r.type === typeFilter;
    const matchQ =
      !query.trim() ||
      r.title.includes(query.trim()) ||
      r.reportDate.includes(query.trim()) ||
      r.type.includes(query.trim());
    return matchType && matchQ;
  });

  const grouped = filtered.reduce<Record<string, typeof filtered>>((acc, r) => {
    const list = acc[r.monthGroup] ?? [];
    list.push(r);
    acc[r.monthGroup] = list;
    return acc;
  }, {});

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="relative flex h-full flex-col bg-background">
      <div className="bg-brand shrink-0 pt-11">
        <NavBar title="AI 小助手" onBack={stack.length > 0 ? pop : openPortalHome} tone="teal" />
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-6">
        <div className="bg-home-transition relative overflow-hidden px-4 pb-8 pt-2 text-ink">
          <MolecularPattern />
          <div className="relative z-10">
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-5 w-5" />
              <h1 className="text-[20px] font-bold">AI 病例库</h1>
            </div>
          </div>

          <div className="glass-pill relative z-10 mt-3 flex items-center gap-3 rounded-2xl p-3">
            <img src={mascotTeal} alt="小乐" width={1024} height={1024} className="h-14 w-14 shrink-0 object-contain" />
            <div>
              <p className="text-[14px] font-medium leading-snug">
                从您的病历夹查找报告，勾选多份对比指标趋势变化
              </p>
              <p className="mt-1 text-[11px] text-foreground">仅供参考 · 不构成医疗诊断</p>
            </div>
          </div>
        </div>

        <div className="space-y-3 px-4 pt-3">
        <div className="flex h-11 items-center gap-2 rounded-full bg-card px-3.5 shadow-xs">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="按时间 / 类型 / 关键字查找报告"
            className="w-full bg-transparent text-[14px] text-ink outline-none placeholder:text-muted-foreground"
          />
        </div>

        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5">
          {REPORT_TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                typeFilter === t ? "border-primary bg-teal-soft text-teal-dark" : "border-border bg-card text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-2xl bg-teal-soft/75 px-3.5 py-2.5 text-xs text-teal-dark">
          <span>① 勾选 2 份以上报告</span>
          <span>② 点击下方开始对比</span>
        </div>

        {Object.keys(grouped).length === 0 ? (
          <EmptyState message="未找到匹配的检查报告" actionLabel="重置筛选" onAction={() => { setQuery(""); setTypeFilter("全部"); }} />
        ) : (
          Object.entries(grouped).map(([month, items]) => (
            <div key={month} className="space-y-2">
              <span className="inline-block rounded-full bg-muted px-3 py-0.5 font-num text-xs font-semibold text-muted-foreground">
                {month}（{items.length}）
              </span>
              <div className="space-y-2">
                {items.map((rep) => {
                  const checked = selectedIds.includes(rep.id);
                  return (
                    <div
                      key={rep.id}
                      className={`card-healing flex items-center gap-3 border p-3.5 transition-colors ${
                        checked ? "border-primary bg-teal-soft/30" : "border-transparent"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleSelect(rep.id)}
                        aria-label={`选择 ${rep.title}`}
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          checked ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"
                        }`}
                      >
                        {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                      </button>
                      <button
                        type="button"
                        onClick={() => push({ name: "reportDetail", reportId: rep.id })}
                        className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-soft text-teal-dark">
                          <FileText className="h-5 w-5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[15px] font-semibold text-ink">{rep.title}</p>
                          <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                            <span className="font-num">{rep.reportDate}</span>
                            <span>{rep.type}</span>
                            {rep.abnormalItems.length > 0 && (
                              <span className="rounded-full bg-warning-soft px-2 py-0.5 text-[10px] font-semibold text-warning">
                                {rep.abnormalItems.length} 项异常
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>

      </div>

      {/* Sticky Compare Bar: pinned to the bottom of the viewport */}
      <div className="z-20 flex shrink-0 items-center justify-between border-t border-border bg-card px-4 py-2.5 shadow-[0_-4px_14px_oklch(0.4_0.02_165/0.08)]">
        <span className="text-[14px] font-medium text-ink">
          已选 <strong className="font-num text-primary">{selectedIds.length}</strong> 份报告
        </span>
        <button
          type="button"
          disabled={selectedIds.length < 2}
          onClick={() => push({ name: "compareSelection", initialReportIds: selectedIds })}
          className="bg-teal-hero h-11 rounded-full px-6 text-[14px] font-semibold text-primary-foreground shadow-sm disabled:opacity-45"
        >
          开始对比
        </button>
      </div>
    </div>
  );
}

export function CompareFileSelectionScreen({
  initialReportId,
  initialReportIds,
}: {
  initialReportId?: string;
  initialReportIds?: string[];
}) {
  const { reports, pop, push, showToast } = usePrototype();
  const mainRef = useRef<HTMLElement>(null);
  const [query, setQuery] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [isDatePopoverOpen, setIsDatePopoverOpen] = useState(false);
  const [calendarYear, setCalendarYear] = useState(() => new Date().getFullYear());
  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    const ids = initialReportIds?.slice(0, 2) ?? (initialReportId ? [initialReportId] : []);
    return ids.filter((id, index) => reports.some((report) => report.id === id) && ids.indexOf(id) === index);
  });

  useLayoutEffect(() => {
    mainRef.current?.scrollTo(0, 0);
  }, []);

  const filteredReports = reports.filter((report) => {
    const searchTerm = query.trim();
    const matchesQuery =
      !searchTerm ||
      report.title.includes(searchTerm) ||
      report.type.includes(searchTerm) ||
      report.reportDate.includes(searchTerm);
    const matchesDate = !dateFilter || report.reportDate.startsWith(dateFilter);
    return matchesQuery && matchesDate;
  });

  const toggleReport = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds((current) => current.filter((selectedId) => selectedId !== id));
      return;
    }

    if (selectedIds.length >= 2) {
      showToast("最多选择两份报告，请先取消一份", "info");
      return;
    }

    setSelectedIds((current) => [...current, id]);
  };

  const selectedReports = selectedIds.map((id) => reports.find((report) => report.id === id));

  return (
    <div className="flex h-full flex-col bg-background pt-11">
      <div className="shrink-0 border-b border-border/70 bg-background">
        <NavBar title="选择对比文件" onBack={pop} tone="white" />
      </div>

      <main ref={mainRef} className="flex-1 overflow-y-auto no-scrollbar pb-5">
        <section className="px-5 pb-5 pt-5">
          <p className="font-sans text-[11px] font-semibold tracking-[0.24em] text-teal-dark">REPORT COMPARISON</p>
          <h2 className="mt-2 font-serif text-[26px] font-semibold leading-tight tracking-tight text-ink">
            选择要比较的报告
          </h2>
          <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
            从病历夹中选择两份文件，查看不同时间的指标变化。
          </p>

          <div className="mt-5 grid grid-cols-2 gap-2.5" aria-label="已选对比文件">
            {[0, 1].map((index) => {
              const report = selectedReports[index];
              return (
                <div
                  key={index}
                  className={`min-h-[88px] rounded-2xl border p-3 transition-colors ${
                    report ? "border-primary/30 bg-teal-soft/60" : "border-border bg-card"
                  }`}
                >
                  <p className="text-[11px] font-semibold tracking-wide text-muted-foreground">报告 {index === 0 ? "A" : "B"}</p>
                  {report ? (
                    <>
                      <p className="mt-1.5 truncate text-[13px] font-semibold text-ink">{report.title}</p>
                      <p className="mt-0.5 font-num text-[12px] text-teal-dark">{report.reportDate.replaceAll("-", ".")}</p>
                    </>
                  ) : (
                    <p className="mt-2 text-[13px] text-muted-foreground">待选择文件</p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className="px-5" aria-label="筛选报告">
          <div className="flex items-center gap-2">
            <label className="flex h-11 min-w-0 flex-1 items-center gap-2.5 rounded-full border border-border bg-card px-3.5 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15">
              <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="搜索报告名称、类型或日期"
                placeholder="搜索报告名称、类型或日期"
                className="min-w-0 flex-1 bg-transparent text-[14px] text-ink outline-none placeholder:text-muted-foreground"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="清除搜索内容"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              )}
            </label>
            <Popover
              open={isDatePopoverOpen}
              onOpenChange={(open) => {
                setIsDatePopoverOpen(open);
                if (open) setCalendarYear(dateFilter ? Number(dateFilter.slice(0, 4)) : new Date().getFullYear());
              }}
            >
              <PopoverTrigger asChild>
                <button
                  type="button"
                  aria-label={dateFilter ? `按月份筛选，当前为 ${dateFilter}` : "按月份筛选"}
                  className={`flex h-11 w-[112px] shrink-0 items-center gap-1.5 rounded-full border px-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 ${dateFilter ? "border-primary/40 bg-primary/5 text-primary" : "border-border bg-card text-foreground"}`}
                >
                  <CalendarDays className="size-4 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 truncate text-[12px] font-medium">
                    {dateFilter ? dateFilter.replace("-", "/") : "按月"}
                  </span>
                </button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-[248px] rounded-2xl p-3">
                <div className="mb-3 flex items-center justify-between">
                  <button
                    type="button"
                    aria-label="上一年"
                    onClick={() => setCalendarYear((year) => year - 1)}
                    className="flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
                  >
                    <ChevronLeft className="size-4" aria-hidden="true" />
                  </button>
                  <p aria-live="polite" className="text-sm font-semibold text-foreground">{calendarYear}年</p>
                  <button
                    type="button"
                    aria-label="下一年"
                    onClick={() => setCalendarYear((year) => year + 1)}
                    className="flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
                  >
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2" role="group" aria-label={`${calendarYear}年月份选择`}>
                  {Array.from({ length: 12 }, (_, index) => {
                    const month = `${calendarYear}-${String(index + 1).padStart(2, "0")}`;
                    const selected = dateFilter === month;
                    return (
                      <button
                        key={month}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setDateFilter(month);
                          setIsDatePopoverOpen(false);
                        }}
                        className={`h-10 rounded-xl text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 ${selected ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"}`}
                      >
                        {index + 1}月
                      </button>
                    );
                  })}
                </div>
              </PopoverContent>
            </Popover>
            {dateFilter && (
              <button
                type="button"
                onClick={() => setDateFilter("")}
                aria-label="清除月份筛选"
                className="flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </section>

        <section className="mt-5 px-5" aria-label="可选择的病历报告">
          <div className="mb-2 flex items-baseline justify-between">
            <h3 className="text-[15px] font-semibold text-ink">病历报告</h3>
            <span className="font-num text-[12px] text-muted-foreground">{filteredReports.length} 份文件</span>
          </div>

          {filteredReports.length > 0 ? (
            <div className="flex flex-col gap-2">
              {filteredReports.map((report) => {
                const selected = selectedIds.includes(report.id);
                return (
                  <button
                    key={report.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleReport(report.id)}
                    className={`flex min-h-[76px] w-full items-center gap-3 rounded-2xl border px-3.5 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      selected
                        ? "border-primary/35 bg-teal-soft/55"
                        : "border-border/75 bg-card hover:border-primary/25 hover:bg-muted/50"
                    }`}
                  >
                    <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${selected ? "bg-primary text-primary-foreground" : "bg-muted text-teal-dark"}`}>
                      <FileText className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[14px] font-semibold text-ink">{report.title}</span>
                      <span className="mt-1 flex items-center gap-2 text-[12px] text-muted-foreground">
                        <span className="font-num">{report.reportDate.replaceAll("-", ".")}</span>
                        <span aria-hidden="true">·</span>
                        <span>{report.type}</span>
                        <span aria-hidden="true">·</span>
                        <span>{report.pages} 页</span>
                      </span>
                    </span>
                    <span className={`flex size-6 shrink-0 items-center justify-center rounded-full border ${selected ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-transparent"}`}>
                      {selected && <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />}
                    </span>
                    <ChevronRight className="size-4 shrink-0 text-muted-foreground/65" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border px-4 py-8 text-center">
              <p className="text-[14px] font-medium text-ink">没有找到匹配的报告</p>
              <p className="mt-1 text-[13px] text-muted-foreground">试试更换关键词或报告类型</p>
            </div>
          )}
        </section>
      </main>

      <footer className="shrink-0 border-t border-border bg-card px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
        <button
          type="button"
          disabled={selectedIds.length !== 2}
          onClick={() => push({ name: "compareResult", reportIds: selectedIds })}
          className="bg-teal-hero flex h-12 w-full items-center justify-center gap-2 rounded-full text-[15px] font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Sparkles className="size-4" aria-hidden="true" />
          开始 AI 对比
          {selectedIds.length > 0 && <span className="font-num text-[13px] opacity-80">{selectedIds.length}/2</span>}
        </button>
        <p className="mt-2 text-center text-[12px] leading-relaxed text-muted-foreground">
          报告内容仅供参考，不构成医疗诊断
        </p>
      </footer>
    </div>
  );
}

export function CompareResultScreen({ reportIds }: { reportIds: string[] }) {
  const { pop, reports, showToast } = usePrototype();
  const first = reports.find((r) => r.id === reportIds[1]) ?? reports[3] ?? reports[0]!;
  const second = reports.find((r) => r.id === reportIds[0]) ?? reports[0]!;

  return (
    <div className="flex h-full flex-col bg-background pt-11">
      <div className="bg-status-sage">
        <NavBar title="AI 对比结果" onBack={pop} tone="teal" />
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4 pb-24">
        {/* VS Header */}
        <div className="relative grid grid-cols-2 gap-2.5">
          {[first, second].map((rep, idx) => (
            <div key={`${rep.id}-${idx}`} className="card-healing p-3 text-center">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
                {idx === 0 ? "历史报告" : "最新报告"}
              </span>
              <p className="mt-1.5 truncate text-[14px] font-bold text-ink">{rep.title}</p>
              <p className="font-num mt-0.5 text-xs text-primary">{rep.reportDate}</p>
            </div>
          ))}
          <span className="bg-teal-hero absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-xs font-bold text-primary-foreground ring-4 ring-background">
            VS
          </span>
        </div>

        <div role="note" className="rounded-xl border border-primary/15 bg-muted/70 px-3.5 py-3 text-[11px] leading-5 text-muted-foreground">
          演示数据 · 以下数值为原型示例，不是您的真实报告或临床分析。对照仅呈现报告中的数值变化，不代表病情改善或恶化。
        </div>

        <div className="rounded-[20px] bg-teal-soft p-4">
          <div className="flex items-center gap-1.5 text-[15px] font-bold text-teal-dark">
            <Sparkles className="h-4 w-4" /> 数值变化摘要
          </div>
          <p className="mt-1.5 text-[14px] leading-relaxed text-ink">
            对比所选两份演示报告的共同指标。变化方向不等同于健康结论；不同实验室的检测方法与参考区间可能不同，请以原报告和医生解读为准。
          </p>
        </div>

        {/* Indicator Table */}
        <div className="card-healing overflow-hidden">
          <div className="grid grid-cols-12 border-b border-border bg-muted/60 px-3.5 py-2.5 text-[11px] font-semibold text-muted-foreground">
            <span className="col-span-4">指标名称</span>
            <span className="col-span-3 text-right">历史</span>
            <span className="col-span-3 text-right">最新</span>
            <span className="col-span-2 text-right">变化</span>
          </div>
          <div className="divide-y divide-border">
            {AI_COMPARE_ROWS.map((row) => (
              <div key={row.name} className="grid grid-cols-12 items-center px-3.5 py-3 text-[13px]">
                <span className="col-span-4 font-medium text-ink">{row.name}</span>
                <span className="font-num col-span-3 text-right text-muted-foreground">{row.prev}</span>
                <span className="font-num col-span-3 text-right font-semibold text-teal-dark">{row.curr}</span>
                <span className="col-span-2 flex justify-end">
                  {row.delta === "up" && <ArrowUp className="h-4 w-4 text-primary" />}
                  {row.delta === "down" && <ArrowDown className="h-4 w-4 text-success" />}
                  {row.delta === "flat" && <ArrowRight className="h-4 w-4 text-muted-foreground" />}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Trend Chart */}
        <div className="card-healing p-4">
          <h3 className="text-[15px] font-bold text-ink">血红蛋白 4 期变化趋势（g/L）</h3>
          <div className="mt-3 h-40 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={AI_TREND_SERIES} margin={{ top: 8, right: 12, left: -24, bottom: 0 }}>
                <XAxis dataKey="period" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[115, 138]} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="var(--primary)"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "var(--primary)" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">示例趋势 · 仅展示数值走向；未呈现参考区间，不能据此判断是否正常或改善。</p>
        </div>

        {/* Non-diagnostic Disclaimer */}
        <div className="flex gap-2 rounded-2xl bg-muted p-3.5 text-xs leading-relaxed text-muted-foreground">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
          <span>
            当前结果页使用预置演示数据，并非由所选文件实时识别生成。正式医疗信息需核对原始报告、检测日期、单位及该实验室参考区间；本页不提供诊断或治疗建议。
          </span>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 border-t border-border bg-card px-4 py-3">
        <button
          type="button"
          onClick={() => showToast("已保存到病历夹")}
          className="bg-teal-hero h-12 w-full rounded-full text-[15px] font-semibold text-primary-foreground shadow-sm"
        >
          保存到病历夹
        </button>
      </div>
    </div>
  );
}
