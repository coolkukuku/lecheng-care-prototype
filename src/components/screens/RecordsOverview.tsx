import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Activity, FileText, FolderOpen, MoreHorizontal, Pill, Plus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrototype } from "@/context/prototype-context";
import type { MedicalReport } from "@/data/mock";
import { groupMedicalArchive } from "@/lib/medical-archive";
const maleTwin = "/prototype/src/assets/health-twin-male.png";
const femaleTwin = "/prototype/src/assets/health-twin-female.png";
type HealthEntryProps = {
  icon: typeof Activity;
  title: string;
  value: string;
  detail: string;
  alert?: boolean;
  disabled?: boolean;
  onClick: () => void;
  className?: string;
};
function HealthEntry({ icon: Icon, title, value, detail, alert = false, disabled = false, onClick, className = "" }: HealthEntryProps) {
  const metric = value.match(/^(\d+)\s+(.+)$/);
  return (
    <Button variant="ghost" disabled={disabled} onClick={onClick} className={`health-entry ${alert ? "health-entry-alert" : ""} ${className} group h-auto w-full flex-col items-start justify-start gap-0 whitespace-normal p-0 text-left`}>
      <span className="health-entry-topline flex w-full items-center gap-1.5">
        <Icon strokeWidth={1.7} className="health-entry-icon h-4 w-4 shrink-0" />
        <span className="truncate text-[12px] font-semibold leading-tight">{title}</span>
      </span>
      <span className="health-entry-value mt-2 flex min-h-7 items-baseline gap-1 font-num">
        {metric ? <><span className="text-[25px] font-medium leading-none">{metric[1]}</span><span className="text-[11px] font-medium">{metric[2]}</span></> : <span className="text-[17px] font-medium leading-none">{value}</span>}
      </span>
      <span className="health-entry-rule mt-2 block w-full" aria-hidden="true" />
      <span className="mt-2 flex w-full min-w-0 items-center justify-between gap-1">
        <span className="min-w-0 truncate text-[10px] font-medium leading-snug" title={detail}>{detail}</span>
        <ArrowUpRight strokeWidth={1.7} className="health-entry-arrow h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none" />
      </span>
    </Button>
  );
}

export function RecordsOverview({ onReportActions }: { onReportActions: (report: MedicalReport) => void }) {
  const { reports, compareRecords, medications, openPortalHome, push, setUploadReportOpen } = usePrototype();
  const [gender, setGender] = useState<"male" | "female">("male");
  const [openedMonth, setOpenedMonth] = useState<string | null>(null);
  const reduced = useReducedMotion();
  const archive = groupMedicalArchive(reports);
  const abnormal = [...reports].sort((a, b) => b.reportDate.localeCompare(a.reportDate)).find((report) => report.abnormalItems.length > 0);
  const todayMedications = medications.filter((medication) => medication.date === "2026-11-30");
  const carouselMedications = [...medications].sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`));
  const openReport = (report: MedicalReport | undefined) => {
    if (report) push({ name: "reportDetail", reportId: report.id });
  };
  return (
    <div className="records-dossier min-h-full overflow-hidden px-4 pb-24 pt-14">
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <Button variant="ghost" size="icon" onClick={openPortalHome} aria-label="返回首页" className="shrink-0 rounded-full border border-border bg-card text-ink"><ArrowLeft /></Button>
          <div><p className="font-num text-[10px] text-primary">YOUR HEALTH DOSSIER</p><h1 className="text-[22px] font-semibold leading-tight text-ink">病历空间</h1></div>
        </div>
        <div className="flex rounded-full border border-border bg-card p-1" role="group" aria-label="虚拟人像性别">
          {([['male', '男'], ['female', '女']] as const).map(([value, label]) => (
            <Button key={value} variant="ghost" aria-pressed={gender === value} onClick={() => setGender(value)} className={`h-8 rounded-full px-3 text-[13px] ${gender === value ? 'bg-ink text-primary-foreground hover:bg-ink hover:text-primary-foreground' : 'text-muted-foreground'}`}>{label}</Button>
          ))}
        </div>
      </header>
      <section aria-label="个人健康概览" className="health-stage mt-3 grid h-[550px] grid-cols-[90px_minmax(0,1fr)_90px] items-stretch">
        <motion.div initial={{ opacity: 0, y: reduced ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : .3 }} className="relative z-10 flex flex-col justify-center pb-10">
          <HealthEntry icon={Pill} title="用药记录" value={`${todayMedications.length} 条记录`} detail="今日用药" onClick={() => push({ name: 'medications' })} />
        </motion.div>
        <div className="health-avatar relative z-0 h-full min-w-0">
          <span aria-hidden="true" className="health-pedestal" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.img key={gender} src={gender === 'male' ? maleTwin : femaleTwin} alt={gender === 'male' ? '男性全身虚拟人像' : '女性全身虚拟人像'} width={768} height={1536} initial={{ opacity: 0, scale: reduced ? 1 : .96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: reduced ? 1 : .96 }} transition={{ duration: reduced ? 0 : .26 }} className="health-avatar-image absolute bottom-0 left-1/2 h-full w-[280px] max-w-none -translate-x-1/2 object-contain object-bottom" />
          </AnimatePresence>
        </div>
        <motion.div initial={{ opacity: 0, y: reduced ? 0 : 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : .36, delay: reduced ? 0 : .06 }} className="relative z-10 flex flex-col gap-18 pt-[130px]">
          <HealthEntry icon={Activity} title="指标异常" value={abnormal ? `${abnormal.abnormalItems.length} 项提醒` : '暂无异常'} detail={abnormal?.abnormalItems[0]?.name ?? '查看异常指标'} alert={!!abnormal} disabled={!abnormal} onClick={() => openReport(abnormal)} className="mt-[-70px]" />
          <HealthEntry icon={Sparkles} title="AI 对比" value={`${compareRecords.length} 条记录`} detail="查看比对记录" onClick={() => push({ name: "aiCompareHistory" })} className="ml-[10px] mt-[72px] pb-[11px]" />
        </motion.div>
      </section>
      <section className="mt-8" aria-label="用药记录">
        <div className="mb-3 flex items-end justify-between gap-2">
          <div><p className="font-num text-[10px] text-primary">MEDICATIONS / TODAY</p><h2 className="mt-1 text-[18px] font-semibold text-ink">用药记录</h2></div>
          <div className="flex shrink-0 items-center gap-1.5">
            <Button variant="ghost" onClick={() => push({ name: "medications" })} className="h-9 px-2 text-xs text-muted-foreground">
              全部记录 <ArrowUpRight />
            </Button>
            <Button variant="outline" size="icon" onClick={() => push({ name: "medications", openNew: true })} aria-label="新增用药记录" className="h-9 w-9 rounded-full bg-card text-primary"><Plus /></Button>
          </div>
        </div>
        {carouselMedications.length > 0 ? (
          <div role="list" aria-label="用药记录轮播，左右滑动查看" className="-mx-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto scroll-px-4 px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {carouselMedications.map((medication) => (
              <Button key={medication.id} role="listitem" variant="outline" onClick={() => push({ name: "medications" })} className="medication-record-card h-auto w-[44%] min-w-0 shrink-0 snap-start flex-col items-start gap-2 rounded-2xl px-3 py-3 text-left whitespace-normal">
                <span className="flex w-full items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-teal-dark"><Pill className="h-3.5 w-3.5" />{medication.time}</span>
                  <span className="shrink-0 rounded-full bg-teal-soft px-2 py-0.5 text-[10px] font-semibold text-teal-dark">{medication.dosage}</span>
                </span>
                <span className="w-full truncate text-[12px] font-semibold text-ink" title={medication.name}>{medication.name}</span>
                <span className="w-full truncate text-[10px] font-normal text-muted-foreground">{medication.frequency}{medication.note ? ` · ${medication.note}` : ""}</span>
              </Button>
            ))}
          </div>
        ) : (
          <Button variant="outline" onClick={() => push({ name: "medications" })} className="h-12 w-full justify-start rounded-2xl text-sm text-muted-foreground">
            今日暂无用药记录，点击查看用药管理
          </Button>
        )}
      </section>
      <section className="mt-8" aria-label="月度病历夹">
        <div className="mb-8 flex items-end justify-between gap-2">
          <div><p className="font-num text-[10px] text-primary">THE MEDICAL ARCHIVE</p><h2 className="mt-1 text-[20px] font-semibold text-ink">我的病历夹</h2></div>
          <div className="flex items-center gap-2.5">
            <Button variant="outline" size="icon" onClick={() => setUploadReportOpen(true)} aria-label="上传报告" className="h-9 w-9 rounded-full bg-card text-primary"><Plus /></Button>
          </div>
        </div>
        {archive.length === 0 && <div className="border-y border-border py-8 text-center"><FolderOpen className="mx-auto mb-3 h-7 w-7 text-primary" /><p className="text-sm text-muted-foreground">还没有病历记录</p><Button variant="link" onClick={() => setUploadReportOpen(true)}>上传第一份报告</Button></div>}
        <div className="space-y-5">
          {archive.map(({ month, records }, index) => {
            const isOpen = openedMonth === month;
            const [year, monthNumber] = month.split('-');
            return (
              <motion.div key={month} layout={!reduced} className={`archive-folder archive-folder-${index % 3}`}>
                <div aria-hidden="true" className="archive-tab"><span className="font-num text-[10px]">{year} / MEDICAL</span></div>
                <Button variant="ghost" aria-expanded={isOpen} aria-controls={`month-${month}`} aria-label={`${isOpen ? '收起' : '打开'}${year}年${monthNumber}月病历夹`} onClick={() => setOpenedMonth(isOpen ? null : month)} className="archive-cover relative h-[114px] w-full justify-between gap-3 whitespace-normal rounded-lg px-5 py-4 text-left">
                  <div><span className="font-num text-[10px] text-muted-foreground">{year} · HEALTH RECORDS</span><div className="mt-1 flex items-baseline gap-2"><span className="font-num text-[36px] font-medium leading-none text-ink">{monthNumber}</span><span className="text-[15px] text-ink">月病历</span></div><p className="mt-2 max-w-[220px] truncate text-[11px] font-normal text-muted-foreground">{Array.from(new Set(records.map(r => r.type))).join(' / ')}</p></div>
                  <div className="self-end text-right"><motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: reduced ? 0 : .25 }} className="mb-2 inline-flex h-7 w-7 items-center justify-center rounded-full border border-ink/20 text-ink"><ArrowUpRight /></motion.span><p className="text-[12px] font-normal text-muted-foreground">{records.length} 份报告</p></div>
                </Button>
                <AnimatePresence initial={false}>
                  {isOpen && <motion.div id={`month-${month}`} key="contents" initial={{ height: 0, opacity: 0, x: reduced ? 0 : -16 }} animate={{ height: 'auto', opacity: 1, x: 0 }} exit={{ height: 0, opacity: 0, x: reduced ? 0 : 16 }} transition={{ duration: reduced ? 0 : .32 }} className="overflow-hidden">
                    <div className="divide-y divide-border px-3 pb-2 pt-3">
                      {records.map(report => <div key={report.id} className="flex items-center gap-1 py-1"><Button variant="ghost" onClick={() => openReport(report)} className="h-auto min-w-0 flex-1 justify-start gap-3 whitespace-normal px-2 py-3 text-left"><FileText className="text-primary" /><span className="min-w-0"><span className="block text-[14px] font-semibold text-ink">{report.title}</span><span className="mt-1 block text-[11px] font-normal text-muted-foreground">{report.reportDate} · {report.pages} 页{report.abnormalItems.length > 0 ? ` · ${report.abnormalItems.length} 项异常` : ''}</span></span></Button><Button variant="ghost" size="icon" aria-label={`${report.title}更多操作`} onClick={() => onReportActions(report)} className="shrink-0 text-muted-foreground"><MoreHorizontal /></Button></div>)}
                    </div>
                  </motion.div>}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
