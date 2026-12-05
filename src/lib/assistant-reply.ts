import type { CompareRecord, MedicalReport, MedicationRecord } from "@/data/mock";

export interface AssistantSource {
  id: string;
  title: string;
  kind: "report" | "compare";
}

export function assistantReply(question: string, data: {
  reports: MedicalReport[];
  compareRecords: CompareRecord[];
  medications: MedicationRecord[];
}, previousQuestion = ""): { text: string; sources: AssistantSource[] } {
  const query = /继续|详细|这个|这些|还有|为什么/.test(question) ? `${previousQuestion} ${question}` : question;
  if (/诊断|停药|加药|减药|治疗/.test(query)) {
    return { text: "仅凭现有档案不能判断诊断，也不能决定停药或调整剂量。请带上报告和用药记录咨询医生。您可以问我报告里记录了哪些指标。", sources: [] };
  }
  if (/比对|对比|变化|趋势/.test(query)) {
    const records = [...data.compareRecords].sort((a, b) => b.comparedAt.localeCompare(a.comparedAt));
    const record = records.find((r) => query.includes(r.title)) ?? records[0];
    if (!record) return { text: "目前没有比对记录，可以先在病历空间选择报告进行对比。", sources: [] };
    const left = data.reports.find((r) => r.id === record.leftReportId);
    const right = data.reports.find((r) => r.id === record.rightReportId);
    if (!left || !right) return { text: "这条比对记录的原始报告不完整，暂时不能解读；请先核对病历夹中的文件。", sources: [] };
    return {
      text: `找到 ${records.length} 条比对记录。最近一次是 ${record.comparedAt}：\n${left.reportDate}「${left.title}」与 ${right.reportDate}「${right.title}」。\n记录摘要：${record.summary}。这不是新的医学判断，具体变化请结合医生意见。`,
      sources: [{ id: record.id, title: record.title, kind: "compare" }],
    };
  }
  if (/用药|药品|吃药/.test(query)) {
    const meds = [...data.medications].sort((a, b) => b.date.localeCompare(a.date));
    const unique = meds.filter((m, i) => meds.findIndex((item) => item.name === m.name) === i);
    return { text: unique.length ? `用药记录中有：\n${unique.map((m) => `${m.name} · ${m.dosage} · ${m.frequency}（${m.date}）`).join("\n")}\n以上为档案中的记录，并非新的服药建议，请以医嘱为准。` : "目前还没有用药记录。", sources: [] };
  }
  if (/病历|报告|异常|指标|血|胆固醇|肝|检查|CT|体检/.test(query)) {
    const sorted = [...data.reports].sort((a, b) => b.reportDate.localeCompare(a.reportDate));
    const month = query.match(/(\d{1,2})月/)?.[1];
    const keyword = ["胆固醇", "甘油三酯", "血常规", "生化", "CT", "体检"].find((word) => query.includes(word));
    const matches = sorted.filter((r) => (!month || Number(r.reportDate.slice(5, 7)) === Number(month)) && (!keyword || `${r.title} ${r.abnormalItems.map((i) => i.name).join(" ")}`.includes(keyword)));
    if (!matches.length) return { text: "现有病历夹中没有找到符合条件的报告，请换一个月份或报告名称。", sources: [] };
    const report = matches[0];
    if (!report) return { text: "目前没有病历记录。", sources: [] };
    const indicators = report.abnormalItems.map((item) => `${item.name}：${item.value} ${item.unit}，${item.statusText}（参考 ${item.reference}）`);
    return {
      text: `找到 ${matches.length} 份相关报告。最近一份是 ${report.reportDate}「${report.title}」。\n${indicators.length ? indicators.join("\n") : "档案中未录入这份报告的异常指标；这不代表检查结果一定正常。"}\n仅整理已录入记录，不替代医生诊断。`,
      sources: [{ id: report.id, title: report.title, kind: "report" }],
    };
  }
  return { text: "我可以帮您查找已录入的病历报告、整理异常指标，或查看已有的比对摘要。您想查哪个月份，或者哪一份报告？", sources: [] };
}