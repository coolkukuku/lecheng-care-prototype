import type { MedicalReport } from "@/data/mock";

/** Archive by the report's selected month, newest first; never by upload time. */
export function groupMedicalArchive(reports: MedicalReport[]) {
  const months = new Map<string, MedicalReport[]>();
  for (const report of reports) {
    const records = months.get(report.monthGroup) ?? [];
    records.push(report);
    months.set(report.monthGroup, records);
  }
  return Array.from(months, ([month, records]) => ({
    month,
    records: [...records].sort((a, b) => b.reportDate.localeCompare(a.reportDate)),
  })).sort((a, b) => b.month.localeCompare(a.month));
}
