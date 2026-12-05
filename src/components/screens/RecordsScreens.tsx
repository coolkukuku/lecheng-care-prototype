import { useState } from "react";
import {
  AlertTriangle,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  MoreHorizontal,
  Pill,
  Plus,
  Sparkles,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import { zhCN } from "date-fns/locale";
import type { DateRange } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";
import { RecordsOverview } from "@/components/screens/RecordsOverview";
import type { MedicalReport, MedicationRecord } from "@/data/mock";
import { usePrototype } from "@/context/prototype-context";
import {
  BottomSheet,
  CenterDialog,
  EmptyState,
  NavBar,
} from "@/components/mini/SharedUI";

function parseDateValue(value: string): Date | undefined {
  if (!value) return undefined;
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day, 12);
}

function formatDateValue(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDateLabel(value: string): string {
  const date = parseDateValue(value);
  return date ? date.toLocaleDateString("zh-CN", { year: "numeric", month: "short", day: "numeric" }) : "请选择";
}

export function RecordsHomeScreen() {
  const { push, deleteReport, showToast } = usePrototype();
  const [actionReport, setActionReport] = useState<MedicalReport | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<MedicalReport | null>(null);

  return (
    <div className="relative">
      <RecordsOverview onReportActions={setActionReport} />

      <BottomSheet open={!!actionReport} onClose={() => setActionReport(null)} title={actionReport?.title ?? "报告操作"}>
        {actionReport && (
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => {
                const id = actionReport.id;
                setActionReport(null);
                push({ name: "reportDetail", reportId: id });
              }}
              className="h-12 w-full rounded-2xl bg-muted text-[15px] font-medium text-ink"
            >
              查看报告详情
            </button>
            <button
              type="button"
              onClick={() => {
                setActionReport(null);
                showToast("报告已保存到本地");
              }}
              className="h-12 w-full rounded-2xl bg-muted text-[15px] font-medium text-ink"
            >
              下载原件
            </button>
            <button
              type="button"
              onClick={() => {
                const id = actionReport.id;
                setActionReport(null);
                push({ name: "compareSelection", initialReportId: id });
              }}
              className="h-12 w-full rounded-2xl bg-teal-soft text-[15px] font-semibold text-teal-dark"
            >
              发起 AI 对比
            </button>
            <button
              type="button"
              onClick={() => {
                const target = actionReport;
                setActionReport(null);
                setDeleteTarget(target);
              }}
              className="h-12 w-full rounded-2xl bg-danger-soft text-[15px] font-semibold text-destructive"
            >
              删除报告
            </button>
          </div>
        )}
      </BottomSheet>

      <CenterDialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="确认删除报告？">
        <p className="text-[14px] text-muted-foreground">删除后不可恢复，关联的异常指标提醒也将同步更新。</p>
        <div className="mt-4 flex gap-2.5">
          <button type="button" onClick={() => setDeleteTarget(null)} className="h-11 flex-1 rounded-full bg-muted text-[14px] font-medium text-foreground">
            取消
          </button>
          <button
            type="button"
            onClick={() => {
              if (deleteTarget) deleteReport(deleteTarget.id);
              setDeleteTarget(null);
              showToast("报告已删除", "info");
            }}
            className="h-11 flex-1 rounded-full bg-destructive text-[14px] font-semibold text-destructive-foreground"
          >
            确认删除
          </button>
        </div>
      </CenterDialog>
    </div>
  );
}

export function UploadReportSheet() {
  const { uploadReportOpen, setUploadReportOpen, addReport, showToast } = usePrototype();
  const [hospital, setHospital] = useState("");
  const [reportDate, setReportDate] = useState("2026-11-30");
  const [files, setFiles] = useState<File[]>([]);

  const handleFiles = (selection: FileList | null) => {
    if (!selection) return;
    const valid = Array.from(selection).filter((file) => {
      const supported = ["image/jpeg", "image/png", "application/pdf"].includes(file.type);
      const withinLimit = file.size <= 10 * 1024 * 1024;
      if (!supported || !withinLimit) {
        showToast(`${file.name} ${!supported ? "格式不支持" : "超过 10MB 限制"}`, "error");
      }
      return supported && withinLimit;
    });
    setFiles((current) => [...current, ...valid].slice(0, 8));
  };

  const handleConfirm = () => {
    if (files.length === 0) {
      showToast("请先选择报告图片或 PDF", "error");
      return;
    }
    const firstName = files[0]?.name.replace(/\\.[^.]+$/, "") ?? "检查报告";
    addReport({
      title: `${hospital.trim() ? `${hospital.trim()} · ` : ""}${firstName}`,
      type: "其他",
      reportDate,
      source: "本机选择 · 原型演示归档",
      pages: files.length,
      abnormalItems: [],
    });
    setUploadReportOpen(false);
    setFiles([]);
    showToast("演示归档完成；文件未上传，尚未进行 OCR 识别", "info");
  };

  return (
    <BottomSheet open={uploadReportOpen} onClose={() => setUploadReportOpen(false)} title="上传报告">
      <div className="space-y-4">
        <div>
          <label htmlFor="report-hospital" className="text-xs font-medium text-muted-foreground">医院</label>
          <input
            id="report-hospital"
            value={hospital}
            onChange={(event) => setHospital(event.target.value)}
            placeholder="请输入医院名称"
            className="mt-1.5 h-11 w-full rounded-[14px] border border-border bg-background px-3.5 text-[14px] text-ink outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="text-xs font-medium text-muted-foreground">报告日期</label>
          <input
            type="date"
            value={reportDate}
            onChange={(e) => setReportDate(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-[14px] border border-border bg-background px-3.5 text-[14px] text-ink outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-primary/40 bg-teal-soft/40 py-5 text-teal-dark focus-within:ring-2 focus-within:ring-primary">
            <UploadCloud className="h-7 w-7" aria-hidden="true" />
            <span className="mt-1.5 text-[14px] font-medium">选择报告图片 / PDF，最多 8 份</span>
            <span className="mt-0.5 text-[11px] text-muted-foreground">单份不超过 10MB · JPG / PNG / PDF</span>
            <input
              type="file"
              accept="image/jpeg,image/png,application/pdf"
              multiple
              className="sr-only"
              aria-label="选择报告图片或 PDF 文件"
              onChange={(event) => {
                handleFiles(event.currentTarget.files);
                event.currentTarget.value = "";
              }}
            />
          </label>

          {files.length > 0 && (
            <ul className="mt-2 space-y-1.5" aria-label="已选择的报告文件">
              {files.map((file, index) => (
                <li key={`${file.name}-${file.lastModified}-${index}`} className="flex items-center justify-between gap-2 rounded-xl bg-muted px-3 py-2 text-xs">
                  <span className="min-w-0 truncate text-foreground">{file.name} · {(file.size / 1024 / 1024).toFixed(1)} MB</span>
                  <button type="button" aria-label={`移除 ${file.name}`} onClick={() => setFiles((current) => current.filter((_, itemIndex) => itemIndex !== index))} className="shrink-0 rounded-full p-1 text-muted-foreground hover:text-destructive"><X className="h-4 w-4" /></button>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-2 rounded-xl bg-muted/70 px-3 py-2 text-[11px] leading-5 text-muted-foreground">原型说明：文件仅在本次页面中选择，不会传到服务器；当前不提供真实上传、文件预览或 OCR 识别。</p>
        </div>

        <button
          type="button"
          onClick={handleConfirm}
          className="bg-teal-hero h-12 w-full rounded-full text-[15px] font-semibold text-primary-foreground shadow-sm"
        >
          确认上传
        </button>
      </div>
    </BottomSheet>
  );
}

export function ReportDetailScreen({ reportId }: { reportId: string }) {
  const { pop, push, reports, deleteReport, showToast } = usePrototype();
  const [confirmDel, setConfirmDel] = useState(false);
  const report = reports.find((r) => r.id === reportId) ?? reports[0];

  if (!report) {
    return (
      <div className="flex h-full flex-col bg-background pt-11">
        <NavBar title="报告详情" onBack={pop} tone="white" />
        <EmptyState message="报告已被删除" actionLabel="返回" onAction={pop} />
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col bg-background pt-11">
      <div className="bg-status-sage">
        <NavBar title={`${report.type} ${report.reportDate}`} onBack={pop} tone="teal" />
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto p-4 pb-24">
        <div className="card-healing space-y-1.5 p-4 text-[14px]">
          <p className="text-[17px] font-bold text-ink">{report.title}</p>
          <p className="text-xs text-muted-foreground">
            报告时间：<span className="font-num">{report.reportDate}</span> · 来源：{report.source}
          </p>
        </div>

        <div className="card-healing flex flex-col items-center justify-center p-5 text-center">
          <div className="flex min-h-36 w-full flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-muted/50 px-4">
            <FileText className="h-10 w-10 text-primary/70" aria-hidden="true" />
            <p className="mt-2 text-[14px] font-medium text-ink">原件预览暂不可用</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">此原型仅展示报告目录与示例字段，未保存原始文件。</p>
          </div>
          <p className="mt-3 w-full text-left text-xs leading-5 text-muted-foreground">识别状态：{report.abnormalItems.length > 0 ? "示例识别结果 · 请对照原件核验" : "未识别"}</p>
        </div>

        {report.abnormalItems.length > 0 && (
          <div className="card-healing p-4">
            <h3 className="text-[15px] font-bold text-destructive">识别到 {report.abnormalItems.length} 项异常指标</h3>
            <div className="mt-2.5 divide-y divide-border">
              {report.abnormalItems.map((ab) => (
                <div key={ab.name} className="flex items-center justify-between py-2.5 first:pt-1 last:pb-0">
                  <div>
                    <p className="text-[14px] font-semibold text-ink">{ab.name}</p>
                    <p className="text-xs text-muted-foreground">参考值：{ab.reference}</p>
                  </div>
                  <span className="font-num text-[16px] font-bold text-destructive">
                    {ab.value} {ab.unit} ↑
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[11px] text-muted-foreground">仅供参考，不构成医疗诊断</p>
          </div>
        )}

        <button
          type="button"
          onClick={() => setConfirmDel(true)}
          className="card-healing flex h-12 w-full items-center justify-center gap-1.5 text-[14px] font-semibold text-destructive"
        >
          <Trash2 className="h-4 w-4" /> 删除此报告
        </button>
      </div>

      <div className="absolute bottom-0 left-0 right-0 flex gap-3 border-t border-border bg-card px-4 py-3">
        <button
          type="button"
          onClick={() => showToast("已保存到本地相册")}
          className="flex h-12 flex-1 items-center justify-center gap-1.5 rounded-full border border-primary text-[15px] font-semibold text-primary"
        >
          <Download className="h-4 w-4" /> 下载
        </button>
        <button
          type="button"
          onClick={() => push({ name: "compareSelection", initialReportId: report.id })}
          className="bg-teal-hero flex h-12 flex-[1.4] items-center justify-center gap-1.5 rounded-full text-[15px] font-semibold text-primary-foreground"
        >
          <Sparkles className="h-4 w-4" /> 发起 AI 对比
        </button>
      </div>

      <CenterDialog open={confirmDel} onClose={() => setConfirmDel(false)} title="删除后不可恢复">
        <p className="text-[14px] text-muted-foreground">确定永久删除「{report.title}」吗？</p>
        <div className="mt-4 flex gap-2.5">
          <button type="button" onClick={() => setConfirmDel(false)} className="h-11 flex-1 rounded-full bg-muted text-sm font-medium">
            取消
          </button>
          <button
            type="button"
            onClick={() => {
              deleteReport(report.id);
              setConfirmDel(false);
              showToast("已删除报告", "info");
              pop();
            }}
            className="h-11 flex-1 rounded-full bg-destructive text-sm font-semibold text-destructive-foreground"
          >
            删除
          </button>
        </div>
      </CenterDialog>
    </div>
  );
}

export function MedicationScreen({ openNew = false }: { openNew?: boolean }) {
  const { pop, medications, saveMedication, showToast } = usePrototype();
  const [selectedDay, setSelectedDay] = useState(30);
  const [sheetOpen, setSheetOpen] = useState(openNew);
  const [editing, setEditing] = useState<MedicationRecord | null>(null);
  const [name, setName] = useState("");
  const [dosage, setDosage] = useState(openNew ? "1 片" : "20mg");
  const [time, setTime] = useState(openNew ? "08:00" : "20:00");
  const [frequency, setFrequency] = useState<MedicationRecord["frequency"]>("每日 1 次");
  const [cycleStartDate, setCycleStartDate] = useState("");
  const [cycleEndDate, setCycleEndDate] = useState("");
  const [cycleCalendarOpen, setCycleCalendarOpen] = useState(false);
  const [note, setNote] = useState("");
  const [nameError, setNameError] = useState("");

  const openForm = (med?: MedicationRecord) => {
    if (med) {
      setEditing(med);
      setName(med.name);
      setDosage(med.dosage);
      setTime(med.time);
      setFrequency(med.frequency);
      setCycleStartDate(med.cycleStartDate ?? "");
      setCycleEndDate(med.cycleEndDate ?? "");
      setNote(med.note ?? "");
    } else {
      setEditing(null);
      setName("");
      setDosage("1 片");
      setTime("08:00");
      setFrequency("每日 1 次");
      setCycleStartDate("");
      setCycleEndDate("");
      setNote("");
    }
    setNameError("");
    setCycleCalendarOpen(false);
    setSheetOpen(true);
  };

  const handleSave = () => {
    if (!name.trim()) {
      setNameError("请填写药品名称");
      return;
    }
    saveMedication({
      ...(editing ? { id: editing.id } : {}),
      date: `2026-11-${String(selectedDay).padStart(2, "0")}`,
      time,
      name: name.trim(),
      dosage: dosage.trim() || "遵医嘱",
      frequency,
      ...(cycleStartDate ? { cycleStartDate } : {}),
      ...(cycleEndDate ? { cycleEndDate } : {}),
      ...(note.trim() ? { note: note.trim() } : {}),
    });
    setSheetOpen(false);
    showToast("已记录用药");
  };

  const daysWithRecords = new Set(medications.map((m) => Number(m.date.slice(-2))));
  const selectedCycleRange: DateRange | undefined = cycleStartDate || cycleEndDate
    ? { from: parseDateValue(cycleStartDate), to: parseDateValue(cycleEndDate) }
    : undefined;

  return (
    <div className="relative flex h-full flex-col bg-background pt-11">
      <div className="bg-status-sage">
        <NavBar title="用药记录" onBack={pop} tone="teal" />
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4 pb-20">
        {/* Compact Month Calendar */}
        <div className="card-healing p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[15px] font-bold text-ink">
              <CalendarDays className="h-4 w-4 text-primary" /> 2026 年 11 月
            </span>
            <span className="text-xs text-muted-foreground">青绿圆点表示有记录</span>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-[11px] text-muted-foreground">
            {["一", "二", "三", "四", "五", "六", "日"].map((d) => (
              <span key={d} className="py-1">{d}</span>
            ))}
            {[24, 25, 26, 27, 28, 29, 30].map((day) => {
              const active = selectedDay === day;
              const hasRec = daysWithRecords.has(day);
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={`flex flex-col items-center justify-center rounded-xl py-1.5 font-num text-[14px] font-medium transition-colors ${
                    active ? "bg-primary text-primary-foreground" : "text-ink hover:bg-muted"
                  }`}
                >
                  <span>{day}</span>
                  <span className={`mt-0.5 h-1.5 w-1.5 rounded-full ${hasRec ? (active ? "bg-card" : "bg-primary") : "bg-transparent"}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* List */}
        <div className="space-y-2.5">
          {medications.map((med) => (
            <button
              key={med.id}
              type="button"
              onClick={() => openForm(med)}
              className="card-healing flex w-full items-center justify-between gap-3 p-4 text-left transition-colors active:bg-muted"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-num rounded-full bg-teal-soft px-2.5 py-0.5 text-xs font-bold text-teal-dark">
                    {med.time}
                  </span>
                  <span className="text-[15px] font-bold text-ink">{med.name}</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {med.dosage} · {med.frequency} · {med.date}
                  {med.note ? ` · ${med.note}` : ""}
                </p>
                {med.cycleStartDate && (
                  <p className="mt-1 text-xs text-teal-dark">
                    用药周期：{med.cycleStartDate}{med.cycleEndDate ? ` 至 ${med.cycleEndDate}` : " 起"}
                  </p>
                )}
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => openForm()}
        aria-label="新增用药记录"
        className="bg-teal-hero shadow-fab absolute bottom-5 right-4 flex h-12 w-12 items-center justify-center rounded-full text-primary-foreground"
      >
        <Plus className="h-6 w-6" />
      </button>

      <BottomSheet open={sheetOpen} onClose={() => setSheetOpen(false)} title={editing ? "编辑用药记录" : "新增用药记录"}>
        <div className="space-y-3">
          <div>
            <label className="text-xs text-muted-foreground">药品名称 *</label>
            <input
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setNameError("");
              }}
              placeholder="如：阿托伐他汀钙片"
              className={`mt-1 h-11 w-full rounded-[14px] border bg-background px-3.5 text-[15px] text-ink outline-none ${
                nameError ? "border-destructive" : "border-border focus:border-primary"
              }`}
            />
            {nameError && <p className="mt-1 text-xs text-destructive">{nameError}</p>}
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="text-xs text-muted-foreground">用药时间 *</label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="mt-1 h-11 w-full rounded-[14px] border border-border bg-background px-3 text-[15px] text-ink"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">单次剂量</label>
              <input
                value={dosage}
                onChange={(e) => setDosage(e.target.value)}
                placeholder="20mg"
                className="mt-1 h-11 w-full rounded-[14px] border border-border bg-background px-3 text-[15px] text-ink"
              />
            </div>
          </div>
          <div>
            <label className="text-xs text-muted-foreground">服药频次</label>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {(["每日 1 次", "每日 2 次", "每日 3 次", "隔日"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFrequency(f)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium ${
                    frequency === f ? "border-primary bg-teal-soft text-teal-dark" : "border-border text-ink"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p id="medication-cycle-label" className="text-xs text-muted-foreground">用药周期（选填）</p>
            <button
              type="button"
              onClick={() => setCycleCalendarOpen((open) => !open)}
              aria-expanded={cycleCalendarOpen}
              aria-controls="medication-cycle-calendar"
              aria-label={`选择用药周期日期，开始日期 ${formatDateLabel(cycleStartDate)}，结束日期 ${formatDateLabel(cycleEndDate)}`}
              className="mt-1.5 flex min-h-14 w-full items-center justify-between gap-2 rounded-[14px] border border-border bg-background px-3 text-left outline-none transition-colors focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
            >
              <CalendarDays className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="min-w-0 flex-1">
                <span className="block text-[10px] text-muted-foreground">开始日期</span>
                <span className={`block truncate text-[13px] font-medium ${cycleStartDate ? "text-ink" : "text-muted-foreground"}`}>
                  {formatDateLabel(cycleStartDate)}
                </span>
              </span>
              <span className="text-xs text-muted-foreground" aria-hidden="true">至</span>
              <span className="min-w-0 flex-1 text-right">
                <span className="block text-[10px] text-muted-foreground">结束日期</span>
                <span className={`block truncate text-[13px] font-medium ${cycleEndDate ? "text-ink" : "text-muted-foreground"}`}>
                  {formatDateLabel(cycleEndDate)}
                </span>
              </span>
            </button>
            {cycleCalendarOpen && (
              <div id="medication-cycle-calendar" className="mt-2 rounded-[16px] border border-border bg-background p-2">
                <Calendar
                  mode="range"
                  selected={selectedCycleRange}
                  onSelect={(range) => {
                    setCycleStartDate(range?.from ? formatDateValue(range.from) : "");
                    setCycleEndDate(range?.to ? formatDateValue(range.to) : "");
                  }}
                  defaultMonth={selectedCycleRange?.from ?? new Date()}
                  numberOfMonths={1}
                  locale={zhCN}
                  labels={{
                    labelNext: () => "下个月",
                    labelPrevious: () => "上个月",
                  }}
                  className="mx-auto p-1"
                />
                <div className="flex items-center justify-between border-t border-border pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setCycleStartDate("");
                      setCycleEndDate("");
                    }}
                    className="min-h-9 rounded-full px-3 text-xs text-muted-foreground transition-colors hover:bg-muted"
                  >
                    清除日期
                  </button>
                  <button
                    type="button"
                    onClick={() => setCycleCalendarOpen(false)}
                    className="min-h-9 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground"
                  >
                    完成
                  </button>
                </div>
              </div>
            )}
          </div>
          <div>
            <label className="text-xs text-muted-foreground">备注（选填）</label>
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="如：饭后温水服用"
              className="mt-1 h-11 w-full rounded-[14px] border border-border bg-background px-3.5 text-[14px] text-ink"
            />
          </div>
          <button
            type="button"
            onClick={handleSave}
            className="bg-teal-hero h-12 w-full rounded-full text-[15px] font-semibold text-primary-foreground"
          >
            保存
          </button>
        </div>
      </BottomSheet>
    </div>
  );
}
