import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Microscope,
  Pill,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { usePrototype } from "@/context/prototype-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ResourceId = "medicines" | "technology";
type ResourceEntry = {
  name: string;
  category: string;
  keywords: string;
  description: string;
  marker: string;
  overview: string;
  focus: string[];
  note: string;
};

type ResourceContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  total: string;
  unit: string;
  description: string;
  placeholder: string;
  icon: typeof Pill;
  entries: ResourceEntry[];
  detailEyebrow: string;
  detailIntro: string;
};

const RESOURCE_CONTENT: Record<ResourceId, ResourceContent> = {
  medicines: {
    eyebrow: "INNOVATIVE MEDICINE & DEVICES",
    title: "特许药械",
    subtitle: "探索创新医疗的更多可能",
    total: "600",
    unit: "+ 项资源",
    description: "浏览创新药品与医疗器械资源，按名称、类别或关注领域进行查找。",
    placeholder: "搜索药品、器械或治疗领域",
    icon: Pill,
    detailEyebrow: "MEDICINE & DEVICE PROFILE",
    detailIntro: "了解资源的基本信息、关注方向与就诊沟通要点。具体适用性和可及情况应由医疗机构及专科医生结合个人情况评估。",
    entries: [
      {
        name: "阿托伐他汀钙片",
        category: "心血管 · 血脂管理",
        keywords: "阿托伐他汀 他汀 降脂",
        description: "心血管领域药品信息。",
        marker: "RX / 001",
        overview: "用于血脂管理的药品类别信息。是否适用、如何使用以及潜在风险，均需结合个人健康状况由医生判断。",
        focus: ["关注血脂相关指标与既往病史", "向医生说明正在使用的药物", "按医嘱了解复诊与监测安排"],
        note: "页面为原型演示内容，不构成诊断或用药建议。请以药品说明书及医生评估为准。",
      },
      {
        name: "苯磺酸氨氯地平片",
        category: "心血管 · 血压管理",
        keywords: "氨氯地平 降压",
        description: "心血管领域药品信息。",
        marker: "RX / 014",
        overview: "心血管领域药品信息示例。实际适应情况、用药方案与注意事项需由医生结合检查结果和病史评估。",
        focus: ["准备近期血压记录与检查资料", "说明既往用药及不适反应", "遵循医生制定的随访计划"],
        note: "页面为原型演示内容，不构成诊断或用药建议。请以药品说明书及医生评估为准。",
      },
      {
        name: "阿达木单抗注射液",
        category: "免疫治疗 · 生物制剂",
        keywords: "阿达木单抗 免疫 生物制剂",
        description: "免疫治疗领域药品信息。",
        marker: "BIO / 028",
        overview: "生物制剂药品信息示例。治疗选择应由专科医生综合疾病情况、既往治疗与相关检查进行评估。",
        focus: ["整理既往治疗经过与病情变化", "就相关检查及治疗风险咨询专科医生", "了解治疗期间的观察与随访安排"],
        note: "页面为原型演示内容，不构成诊断或用药建议。请以药品说明书及医生评估为准。",
      },
      {
        name: "注射用曲妥珠单抗",
        category: "肿瘤治疗 · 生物制剂",
        keywords: "曲妥珠单抗 抗体 肿瘤",
        description: "肿瘤治疗领域药品信息。",
        marker: "BIO / 036",
        overview: "肿瘤治疗相关药品信息示例。是否适用需依据诊断资料、检测结果及专科医生意见综合判断。",
        focus: ["携带病理及相关检测报告", "与专科医生确认评估路径", "了解治疗安排与监测方式"],
        note: "页面为原型演示内容，不构成诊断或用药建议。请以药品说明书及医生评估为准。",
      },
    ],
  },
  technology: {
    eyebrow: "BIOMEDICAL FRONTIERS",
    title: "生物医疗新技术",
    subtitle: "关注医学探索与临床转化",
    total: "58",
    unit: " 项方向",
    description: "认识前沿生物医疗技术方向，了解相关领域与临床沟通信息。",
    placeholder: "搜索技术名称或研究领域",
    icon: Microscope,
    detailEyebrow: "BIOMEDICAL TECHNOLOGY PROFILE",
    detailIntro: "从技术方向、评估重点到就诊沟通，帮助您建立初步认识。技术进展和实际可及性以医疗机构及临床评估为准。",
    entries: [
      {
        name: "细胞治疗技术",
        category: "再生医学 · 细胞治疗",
        keywords: "细胞 治疗 再生医学",
        description: "细胞治疗相关技术方向。",
        marker: "CELL / 08",
        overview: "细胞治疗是生物医学领域持续发展的研究与临床转化方向之一。不同技术路径的证据、适用范围和实施条件存在差异。",
        focus: ["了解技术路径与适用范围", "核实临床证据与机构资质", "由专科团队评估风险及可及性"],
        note: "页面为技术方向的科普示例，不代表项目已开放或适用于个人。",
      },
      {
        name: "基因治疗技术",
        category: "遗传医学 · 基因治疗",
        keywords: "基因 遗传 治疗",
        description: "基因治疗相关技术方向。",
        marker: "GENE / 12",
        overview: "基因治疗相关研究探索通过不同技术路径应对特定疾病。个体评估通常需要结合诊断、遗传及其他临床资料。",
        focus: ["整理诊断及遗传相关资料", "询问技术证据与评估流程", "了解潜在风险和后续随访"],
        note: "页面为技术方向的科普示例，不代表项目已开放或适用于个人。",
      },
      {
        name: "酶替代治疗",
        category: "罕见病 · 酶替代",
        keywords: "酶 替代 罕见病",
        description: "罕见病治疗相关技术方向。",
        marker: "RARE / 21",
        overview: "酶替代治疗是部分罕见病领域的治疗方向。具体评估需考虑疾病类型、检查结果、治疗方案及持续管理需求。",
        focus: ["携带既往诊断与检查记录", "确认疾病类型及评估条件", "与医生沟通长期管理安排"],
        note: "页面为技术方向的科普示例，不代表项目已开放或适用于个人。",
      },
      {
        name: "精准放射治疗",
        category: "肿瘤医学 · 精准治疗",
        keywords: "放射 肿瘤 精准",
        description: "肿瘤精准治疗相关技术方向。",
        marker: "ONCO / 34",
        overview: "精准放射治疗关注治疗计划与个体情况的匹配。临床决策需要结合影像、病理、既往治疗及专科团队评估。",
        focus: ["准备影像与病理等相关报告", "了解方案制定及评估流程", "确认治疗期间的随访与支持"],
        note: "页面为技术方向的科普示例，不代表项目已开放或适用于个人。",
      },
    ],
  },
};

function ResourceHero({
  content,
  onBack,
  detail = false,
  entry,
}: {
  content: ResourceContent;
  onBack: () => void;
  detail?: boolean;
  entry?: ResourceEntry;
}) {
  const Icon = content.icon;
  const eyebrow = detail ? content.detailEyebrow : content.eyebrow;
  return (
    <header className="relative isolate min-h-[330px] overflow-hidden bg-ink pt-2 text-primary-foreground">
      <img
        src={detail && content === RESOURCE_CONTENT.medicines ? "/images/medicine-detail.png" : "/prototype/src/assets/hospital-aerial.jpg"}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/80 to-ink/20" aria-hidden="true" />
      <div className="px-5 pb-6 pt-[58px]">
        <div className="flex items-center justify-between gap-3">
          <Button
            variant="ghost"
            onClick={onBack}
            aria-label={detail ? "返回资源目录" : "返回乐城介绍"}
            className="h-10 gap-2 rounded-full border border-white/35 bg-ink/35 px-3.5 text-primary-foreground backdrop-blur-sm hover:bg-ink/55 hover:text-primary-foreground"
          >
            <ArrowLeft className="size-4" /> 返回
          </Button>
          <span className="font-num text-[9px] tracking-[0.17em] text-primary-foreground/85">LECHENG · HAINAN</span>
        </div>

        <div className="mt-14">
          <p className="font-num text-[10px] tracking-[0.19em] text-primary-foreground/85">{eyebrow}</p>
          {detail && entry ? (
            <>
              <p className="mt-4 font-num text-[10px] tracking-[0.18em] text-primary-foreground/75">{entry.marker}</p>
              <h1 className="mt-2 max-w-[19rem] text-balance text-[29px] font-semibold leading-[1.35] tracking-tight">{entry.name}</h1>
              <p className="mt-2 text-[13px] text-primary-foreground/85">{entry.category}</p>
            </>
          ) : (
            <>
              <h1 className="mt-3 max-w-[19rem] text-balance text-[30px] font-semibold leading-[1.32] tracking-tight">{content.title}</h1>
              <p className="mt-2 text-[13px] tracking-wide text-primary-foreground/85">{content.subtitle}</p>
              <div className="mt-6 flex items-end justify-between gap-3 border-t border-white/35 pt-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-num text-[38px] leading-none tracking-tight">{content.total}</span>
                  <span className="text-[12px] text-primary-foreground/85">{content.unit}</span>
                </div>
                <span className="flex size-10 items-center justify-center rounded-full border border-white/35 bg-white/10" aria-hidden="true">
                  <Icon className="size-5" strokeWidth={1.5} />
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

function ResourceEntryDetail({
  content,
  entry,
  onBack,
}: {
  content: ResourceContent;
  entry: ResourceEntry;
  onBack: () => void;
}) {
  return (
    <>
      <ResourceHero content={content} onBack={onBack} detail entry={entry} />
      <div className="px-5 pb-10">
        <section className="border-b border-border py-6" aria-labelledby="resource-overview-title">
          <p className="font-num text-[10px] tracking-[0.18em] text-primary">AT A GLANCE</p>
          <h2 id="resource-overview-title" className="mt-2 text-[20px] font-semibold tracking-tight text-ink">基本介绍</h2>
          <p className="mt-3 text-[14px] leading-7 text-foreground">{entry.overview}</p>
        </section>

        <section className="py-6" aria-labelledby="resource-focus-title">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="font-num text-[10px] tracking-[0.18em] text-primary">WHAT TO DISCUSS</p>
              <h2 id="resource-focus-title" className="mt-2 text-[20px] font-semibold tracking-tight text-ink">沟通时可以关注</h2>
            </div>
            <span className="font-num text-[11px] text-muted-foreground">{entry.focus.length.toString().padStart(2, "0")} POINTS</span>
          </div>
          <ol className="mt-4 divide-y divide-border border-y border-border">
            {entry.focus.map((point, index) => (
              <li key={point} className="flex items-start gap-3 py-4">
                <span className="font-num pt-0.5 text-[11px] tracking-[0.1em] text-primary">0{index + 1}</span>
                <p className="text-[14px] leading-6 text-foreground">{point}</p>
              </li>
            ))}
          </ol>
        </section>

        <aside className="flex items-start gap-3 border-t border-border pt-5" aria-label="重要提示">
          <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
          <p className="text-[12px] leading-6 text-muted-foreground">{entry.note}</p>
        </aside>
      </div>
    </>
  );
}

export function MedicalResourceDetailScreen({ resourceId }: { resourceId: ResourceId }) {
  const { pop } = usePrototype();
  const [query, setQuery] = useState("");
  const [selectedEntry, setSelectedEntry] = useState<ResourceEntry | null>(null);
  const content = RESOURCE_CONTENT[resourceId];
  const filteredEntries = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    if (!term) return content.entries;
    return content.entries.filter((entry) =>
      `${entry.name} ${entry.category} ${entry.keywords}`.toLocaleLowerCase().includes(term),
    );
  }, [content.entries, query]);

  return (
    <main className="h-full overflow-y-auto bg-background pb-8 no-scrollbar">
      {selectedEntry ? (
        <ResourceEntryDetail content={content} entry={selectedEntry} onBack={() => setSelectedEntry(null)} />
      ) : (
        <>
          <ResourceHero content={content} onBack={pop} />
          <section className="px-5 pt-6" aria-label={`${content.title}目录搜索`}>
            <p className="text-[14px] leading-6 text-muted-foreground">{content.description}</p>
            <label htmlFor="resource-search" className="sr-only">搜索{content.title}</label>
            <div className="mt-4 flex min-h-12 items-center gap-3 border-b border-border bg-background transition-colors focus-within:border-primary">
              <Search aria-hidden="true" className="size-4 shrink-0 text-primary" />
              <Input
                id="resource-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={content.placeholder}
                className="h-12 min-w-0 border-0 bg-transparent px-0 text-[14px] shadow-none focus-visible:ring-0"
              />
              {query && (
                <Button type="button" variant="ghost" size="icon" aria-label="清空搜索" onClick={() => setQuery("")} className="size-10 shrink-0 rounded-full text-muted-foreground">
                  <X className="size-4" />
                </Button>
              )}
            </div>
          </section>

          <section className="px-5 pb-5 pt-8" aria-labelledby="resource-results-title">
            <div className="mb-4 flex items-end justify-between gap-2">
              <div>
                <p className="font-num text-[10px] tracking-[0.18em] text-primary">CURATED DIRECTORY</p>
                <h2 id="resource-results-title" className="mt-1 text-[20px] font-semibold tracking-tight text-ink">资源目录</h2>
              </div>
              <span className="font-num text-[11px] text-muted-foreground">{filteredEntries.length.toString().padStart(2, "0")} / {content.entries.length.toString().padStart(2, "0")}</span>
            </div>
            {filteredEntries.length ? (
              <ul className="flex flex-col divide-y divide-border border-y border-border" aria-live="polite">
                {filteredEntries.map((entry) => (
                  <li key={entry.name}>
                    <button
                      type="button"
                      onClick={() => setSelectedEntry(entry)}
                      className="group flex min-h-[106px] w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                      aria-label={`查看${entry.name}详情`}
                    >
                      <span className="min-w-0">
                        <span className="font-num block text-[10px] tracking-[0.15em] text-primary">{entry.marker}</span>
                        <span className="mt-1.5 block text-[16px] font-semibold leading-6 text-ink">{entry.name}</span>
                        <span className="mt-1 block text-[12px] text-muted-foreground">{entry.category}</span>
                        <span className="mt-2 block text-[13px] leading-5 text-muted-foreground">{entry.description}</span>
                      </span>
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-ink transition-colors group-hover:border-primary group-hover:text-primary" aria-hidden="true">
                        <ArrowUpRight className="size-4" />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p role="status" className="border-y border-dashed border-border px-4 py-8 text-center text-[14px] text-muted-foreground">没有找到匹配内容，请换个关键词试试。</p>
            )}
            <div className="mt-5 flex items-start gap-2 text-[12px] leading-6 text-muted-foreground">
              <Check aria-hidden="true" className="mt-1 size-3.5 shrink-0 text-primary" />
              <p>目录条目为原型展示。实际开放资源、适用范围及相关信息请以医疗机构公示为准。</p>
            </div>
            <div className="mt-6 flex items-center gap-2 border-t border-border pt-4 font-num text-[9px] tracking-[0.16em] text-muted-foreground">
              <span>LECHENG HEALTHCARE</span><span aria-hidden="true">·</span><span>DISCOVER MORE</span><ArrowRight aria-hidden="true" className="ml-auto size-3.5" />
            </div>
          </section>
        </>
      )}
    </main>
  );
}
