import { ArrowLeftRight, ChevronRight, FileText } from "lucide-react";
import { usePrototype } from "@/context/prototype-context";
import { EmptyState, NavBar } from "@/components/mini/SharedUI";
import type { MedicalReport } from "@/data/mock";

function FileSide({ label, report }: { label: string; report: MedicalReport | undefined }) {
  return (
    <div className="min-w-0 flex-1 rounded-xl border border-border bg-background/70 p-2.5 text-left">
      <div className="flex items-center justify-between gap-1">
        <span className="text-[10px] font-medium text-muted-foreground">{label}</span>
        {report && <span className="rounded bg-teal-soft px-1.5 py-0.5 text-[10px] font-medium text-teal-dark">{report.type}</span>}
      </div>
      <div className="mt-1.5 flex items-start gap-1.5">
        <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
        <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink">{report?.title ?? "报告文件已移除"}</p>
      </div>
      <p className="font-num mt-1.5 text-[11px] text-muted-foreground">{report?.reportDate ?? "--"}</p>
    </div>
  );
}

export function CompareHistoryScreen() {
  const { compareRecords, reports, pop, push } = usePrototype();

  return (
    <div className="flex h-full flex-col bg-background pt-11">
      <div className="bg-status-sage shrink-0">
        <NavBar title="AI 对比记录" onBack={pop} tone="teal" />
      </div>

      <div className="no-scrollbar flex-1 space-y-3 overflow-y-auto px-4 pb-8 pt-3">
        <div className="flex items-center justify-between px-0.5 text-xs text-muted-foreground">
          <span>共 {compareRecords.length} 条比对记录</span>
          <span>点击卡片查看详情</span>
        </div>

        {compareRecords.length === 0 ? (
          <EmptyState message="暂无比对记录" />
        ) : (
          compareRecords.map((record) => {
            const leftReport = reports.find((r) => r.id === record.leftReportId);
            const rightReport = reports.find((r) => r.id === record.rightReportId);
            return (
              <button
                key={record.id}
                type="button"
                onClick={() => push({ name: "compareResult", reportIds: [record.rightReportId, record.leftReportId] })}
                className="card-healing block w-full border border-border p-3.5 text-left transition-colors active:bg-muted/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="truncate text-[15px] font-semibold text-ink">{record.title}</h2>
                  <div className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
                    <span className="font-num">{record.comparedAt}</span>
                    <ChevronRight className="h-4 w-4" />
                  </div>
                </div>

                <div className="mt-3 flex items-stretch gap-2">
                  <FileSide label="基准文件" report={leftReport} />
                  <div className="flex shrink-0 items-center justify-center">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-border bg-card text-primary" aria-hidden="true">
                      <ArrowLeftRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <FileSide label="对比文件" report={rightReport} />
                </div>

                <p className="mt-2.5 truncate text-xs text-muted-foreground">{record.summary}</p>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}