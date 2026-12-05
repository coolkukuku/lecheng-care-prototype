const hospitalCover = "/prototype/src/assets/hospital-cover.jpg";
const lechengHero = "/prototype/src/assets/lecheng-hero.jpg";
const galleryGarden = "/prototype/src/assets/hospital-gallery-garden.jpg";
const galleryAtrium = "/prototype/src/assets/hospital-gallery-atrium.jpg";
const gallerySuite = "/prototype/src/assets/hospital-gallery-suite.jpg";
const companion1 = "/prototype/src/assets/companion-1.jpg";
const companion2 = "/prototype/src/assets/companion-2.jpg";
const companion3 = "/prototype/src/assets/companion-3.jpg";
const companion4 = "/prototype/src/assets/companion-4.jpg";
export type RootTabKey = "home" | "mine";
export type TabKey = "home" | "companion" | "ai" | "records";
export type OrderStatus = "pending_pay" | "pending_service" | "in_service" | "completed" | "cancelled";
export type RegistrationStatus = "pending" | "accepted" | "completed";

export interface Hospital {
  id: string;
  name: string;
  city: string;
  level: "三甲" | "三乙" | "社区" | "专科";
  distanceKm: number;
  address: string;
  phone: string;
  departments: string[];
  intro: string;
  medicare: boolean;
  cover: string;
}

export interface MedicalProject {
  id: string;
  name: string;
  audience: string;
  audienceTags: string[];
  priceFrom: number;
  intro: string;
  steps: { title: string; desc: string }[];
  cover: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  duration: string;
  price: number;
  desc: string;
  theme: "teal" | "lavender" | "pink";
  highlights: string[];
}

export interface Companion {
  id: string;
  name: string;
  role: string;
  avatar: string;
  initials: string;
  avatarTone: string;
  rating: number;
  serviceCount: number;
  goodRate: number;
  distanceKm: number;
  tags: string[];
  bio: string;
  area: string;
  wechat: string;
  phone: string;
  phoneMasked: string;
  online: boolean;
  reviews: { id: string; user: string; rating: number; text: string; date: string }[];
}

export interface OrderItem {
  id: string;
  orderNo: string;
  serviceId: string;
  serviceName: string;
  companionId: string;
  companionName: string;
  companionInitials: string;
  companionTone: string;
  companionPhone: string;
  hospitalName: string;
  department: string;
  meetingPoint: string;
  visitDate: string;
  patientName: string;
  patientPhone: string;
  note?: string;
  amount: number;
  status: OrderStatus;
  refundStatus?: "refunding" | "refunded";
  cancelReason?: string;
  reviewed?: boolean;
  createdAt: string;
}

export interface AbnormalIndicator {
  name: string;
  value: string;
  unit: string;
  direction: "up" | "down";
  statusText: string;
  reference: string;
}

export interface MedicalReport {
  id: string;
  title: string;
  type: "血常规" | "生化" | "影像" | "体检报告" | "病历" | "其他";
  reportDate: string;
  monthGroup: string;
  source: "手动上传" | "活动报名归档" | "本机选择 · 原型演示归档";
  pages: number;
  abnormalItems: AbnormalIndicator[];
}

export interface CompareRecord {
  id: string;
  title: string;
  comparedAt: string;
  summary: string;
  leftReportId: string;
  rightReportId: string;
}

export interface MedicationRecord {
  id: string;
  date: string;
  time: string;
  name: string;
  dosage: string;
  frequency: "每日 1 次" | "每日 2 次" | "每日 3 次" | "隔日";
  cycleStartDate?: string;
  cycleEndDate?: string;
  note?: string;
}

export interface CommunityEvent {
  id: string;
  title: string;
  time: string;
  place: string;
  speaker: string;
  remaining: number;
  capacity: number;
  category: string;
  status: "open" | "ended";
  cover: string;
  intro: string;
  notice: string;
}

export interface RegistrationRecord {
  id: string;
  eventId: string;
  eventTitle: string;
  cover: string;
  createdAt: string;
  status: RegistrationStatus;
  name: string;
  roomNo: string;
  phone: string;
  demand: string;
  attachments: string[];
  adminNote?: string;
}

export const CITIES = ["乐城", "琼海", "海口", "三亚"] as const;

export const HOSPITALS: Hospital[] = [
  {
    id: "h1",
    name: "乐城第一人民医院",
    city: "乐城",
    level: "三甲",
    distanceKm: 0.8,
    address: "乐城康养大道 128 号",
    phone: "0898-6290-1120",
    departments: ["心内科", "老年病科"],
    intro: "乐城核心三级甲等综合医院，设有老年医学中心与慢病绿色通道，支持特许药械与多学科会诊。",
    medicare: true,
    cover: hospitalCover,
  },
  {
    id: "h2",
    name: "乐城中医院",
    city: "乐城",
    level: "三甲",
    distanceKm: 2.3,
    address: "乐城杏林路 66 号",
    phone: "0898-6290-2230",
    departments: ["中医康复", "治未病科"],
    intro: "专注中西医结合调理与术后康复，环境静谧宽敞，配备无障碍轮椅通道与代煎中药配送。",
    medicare: true,
    cover: lechengHero,
  },
  {
    id: "h3",
    name: "乐城社区医院",
    city: "乐城",
    level: "社区",
    distanceKm: 0.5,
    address: "乐城康宁街 18 号",
    phone: "0898-6290-3310",
    departments: ["全科门诊", "慢病开药"],
    intro: "紧邻社区居住区，日常开药、血压血糖复查、疫苗接种一站式便捷办理。",
    medicare: true,
    cover: hospitalCover,
  },
  {
    id: "h4",
    name: "省立医院乐城分院",
    city: "乐城",
    level: "三乙",
    distanceKm: 5.1,
    address: "博鳌先行区东路 88 号",
    phone: "0898-6290-5580",
    departments: ["消化内科", "骨科中心"],
    intro: "引进省级专家坐诊，胃肠镜无痛检查与关节微创诊疗口碑突出，支持预约转诊。",
    medicare: true,
    cover: lechengHero,
  },
  {
    id: "h5",
    name: "乐城妇产医院",
    city: "乐城",
    level: "专科",
    distanceKm: 3.4,
    address: "乐城海棠路 205 号",
    phone: "0898-6290-6690",
    departments: ["妇科诊疗", "产后康养"],
    intro: "花园式专科医疗机构，提供一对一舒缓陪诊与私密问诊体验。",
    medicare: true,
    cover: hospitalCover,
  },
];

export const MEDICAL_PROJECTS: MedicalProject[] = [
  {
    id: "proj-1",
    name: "心血管慢病全程护航",
    audience: "适合高血压、冠心病复诊长辈",
    audienceTags: ["老年人", "异地就医", "术后康复"],
    priceFrom: 298,
    intro: "由熟悉心内科流程的专业陪诊师全程陪同挂号、心电图检查、专家问诊与取药，并同步整理医嘱发送家属。",
    steps: [
      { title: "在线预约", desc: "选择服务项目与就诊医院，填写长辈基础情况" },
      { title: "陪诊师确认", desc: "30 分钟内电话联系，提前规划最优院内动线" },
      { title: "到院陪同", desc: "提前到达导诊台迎候，全程协助检查与问诊记录" },
      { title: "报告回传", desc: "检查结果拍照归档至病历夹，子女随时安心查看" },
    ],
    cover: lechengHero,
  },
  {
    id: "proj-2",
    name: "无痛胃肠镜安心陪护",
    audience: "适合需麻醉检查、无人陪同住户",
    audienceTags: ["老年人", "独自就医", "术后康复"],
    priceFrom: 398,
    intro: "涵盖术前清肠提醒、麻醉签字协助、检查室门口守候、苏醒期贴心照护及护送返家。",
    steps: [
      { title: "术前指导", desc: "提前一天提醒清肠饮食与携带物品" },
      { title: "院内办理", desc: "代办麻醉评估与排队报到手续" },
      { title: "苏醒照护", desc: "全程守候观察室，贴心递送温水与流食建议" },
      { title: "平安送返", desc: "确认状态平稳后护送至社区或交接家属" },
    ],
    cover: hospitalCover,
  },
  {
    id: "proj-3",
    name: "特许医疗绿色导诊",
    audience: "适合异地来乐城寻医与复查客户",
    audienceTags: ["异地就医", "孕产妇", "老年人"],
    priceFrom: 298,
    intro: "熟悉博鳌乐城先行区各院区分布与特许药械申请流程，帮您省去奔波与排队烦恼。",
    steps: [
      { title: "需求对接", desc: "梳理既往病历与目标科室专家排班" },
      { title: "院区接应", desc: "医院门诊大厅专人举牌迎候" },
      { title: "问诊纪要", desc: "记录医生核心用药与复查建议" },
      { title: "归档随访", desc: "资料上传病历夹，支持 AI 历史指标对比" },
    ],
    cover: lechengHero,
  },
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "svc-basic",
    name: "基础陪诊 2 小时",
    duration: "2 小时",
    price: 128,
    desc: "挂号 / 候诊 / 取药 / 院内引导",
    theme: "teal",
    highlights: ["提前 15 分钟到院", "协助建档取号", "代取常规药品"],
  },
  {
    id: "svc-full",
    name: "全程陪诊 6 小时",
    duration: "6 小时",
    price: 298,
    desc: "含挂号、问诊记录、检查陪同及取报告",
    theme: "lavender",
    highlights: ["全程一对一陪伴", "医嘱文字纪要", "免费代取化验报告"],
  },
  {
    id: "svc-endo",
    name: "胃肠镜全程陪护",
    duration: "半日专享",
    price: 398,
    desc: "含术前陪同 / 麻醉守候 / 术后照护",
    theme: "pink",
    highlights: ["术前清肠提醒", "苏醒室全程看护", "协助领取病理单"],
  },
];

export const COMPANIONS: Companion[] = [
  {
    id: "c1",
    name: "王芳",
    role: "资深持证护师 · 5年经验",
    avatar: companion1,
    initials: "王芳",
    avatarTone: "bg-teal-soft text-teal-dark",
    rating: 4.9,
    serviceCount: 326,
    goodRate: 98,
    distanceKm: 1.2,
    tags: ["耐心细致", "会本地方言", "三甲熟悉"],
    bio: "前公立医院护师，5 年老年陪诊与慢病照护经验，熟悉乐城第一人民医院各科室动线，沟通温柔有耐心。",
    area: "乐城社区及周边 5km",
    wechat: "wangfang_pz",
    phone: "13800136688",
    phoneMasked: "138 **** 6688",
    online: true,
    reviews: [
      { id: "rv1", user: "张阿姨", rating: 5, text: "王姑娘特别细心，提前就在大厅等我，帮我把医生说的话写得清清楚楚。", date: "2026-11-24" },
      { id: "rv2", user: "李先生（家属）", rating: 5, text: "我在外地工作不放心爸妈去医院，王芳全程拍照同步进度，非常安心！", date: "2026-11-18" },
    ],
  },
  {
    id: "c2",
    name: "李静",
    role: "持证执业护士 · 胃肠镜专长",
    avatar: companion2,
    initials: "李静",
    avatarTone: "bg-lavender-soft text-accent-foreground",
    rating: 4.9,
    serviceCount: 284,
    goodRate: 99,
    distanceKm: 1.8,
    tags: ["护理背景", "守时靠谱", "胃肠镜专长"],
    bio: "持护士执业证与健康证，擅长无痛胃肠镜陪护及老年术后复查，细致周到。",
    area: "乐城及博鳌院区 6km",
    wechat: "lijing_care",
    phone: "13900138822",
    phoneMasked: "139 **** 8822",
    online: true,
    reviews: [
      { id: "rv3", user: "周奶奶", rating: 5, text: "做胃镜一直守在门口，醒来第一时间给我倒温水，像自家闺女一样。", date: "2026-11-21" },
    ],
  },
  {
    id: "c3",
    name: "陈晓",
    role: "康复治疗师 · 轮椅协护",
    avatar: companion3,
    initials: "陈晓",
    avatarTone: "bg-pink-soft text-pink-accent",
    rating: 4.8,
    serviceCount: 198,
    goodRate: 97,
    distanceKm: 0.9,
    tags: ["反应迅速", "轮椅协助", "中医院熟悉"],
    bio: "康复治疗专业出身，力气足且细致，可协助行动不便长辈推轮椅、办理医保慢病审批。",
    area: "乐城核心区 3km",
    wechat: "chenxiao_pz",
    phone: "13700135599",
    phoneMasked: "137 **** 5599",
    online: true,
    reviews: [
      { id: "rv4", user: "吴爷爷", rating: 5, text: "推轮椅很稳，帮我代取了中药还送到楼下，点赞！", date: "2026-11-15" },
    ],
  },
  {
    id: "c4",
    name: "赵敏",
    role: "高级医疗导诊 · 8年经验",
    avatar: companion4,
    initials: "赵敏",
    avatarTone: "bg-warning-soft text-warning",
    rating: 4.9,
    serviceCount: 241,
    goodRate: 98,
    distanceKm: 2.4,
    tags: ["双语沟通", "报告整理", "三甲熟悉"],
    bio: "8 年医疗导诊服务经验，擅长多学科会诊资料梳理与用药清单核对。",
    area: "乐城及周边 8km",
    wechat: "zhaomin_pz",
    phone: "13600134477",
    phoneMasked: "136 **** 4477",
    online: false,
    reviews: [
      { id: "rv5", user: "林女士", rating: 5, text: "帮妈妈整理了三年的化验单，医生一看就明白了。", date: "2026-11-10" },
    ],
  },
];

export const INITIAL_ORDERS: OrderItem[] = [
  {
    id: "o1",
    orderNo: "202612030001",
    serviceId: "svc-full",
    serviceName: "全程陪诊 6 小时",
    companionId: "c1",
    companionName: "王芳",
    companionInitials: "王芳",
    companionTone: "bg-teal-soft text-teal-dark",
    companionPhone: "13800136688",
    hospitalName: "乐城第一人民医院",
    department: "心内科",
    meetingPoint: "门诊大厅导诊台",
    visitDate: "2026-12-03 周四 上午",
    patientName: "张阿姨",
    patientPhone: "138****6688",
    note: "高血压复查，需做心电图",
    amount: 298,
    status: "in_service",
    createdAt: "2026-12-03 10:02",
  },
  {
    id: "o2",
    orderNo: "202612040018",
    serviceId: "svc-basic",
    serviceName: "基础陪诊 2 小时",
    companionId: "c3",
    companionName: "陈晓",
    companionInitials: "陈晓",
    companionTone: "bg-pink-soft text-pink-accent",
    companionPhone: "13700135599",
    hospitalName: "乐城社区医院",
    department: "全科门诊",
    meetingPoint: "一楼挂号处",
    visitDate: "2026-12-05 周六 上午",
    patientName: "张阿姨",
    patientPhone: "138****6688",
    amount: 128,
    status: "pending_pay",
    createdAt: "2026-11-30 09:20",
  },
  {
    id: "o3",
    orderNo: "202612060009",
    serviceId: "svc-endo",
    serviceName: "胃肠镜全程陪护",
    companionId: "c2",
    companionName: "李静",
    companionInitials: "李静",
    companionTone: "bg-lavender-soft text-accent-foreground",
    companionPhone: "13900138822",
    hospitalName: "省立医院乐城分院",
    department: "消化内科",
    meetingPoint: "内镜中心入口",
    visitDate: "2026-12-08 周二 上午",
    patientName: "张阿姨",
    patientPhone: "138****6688",
    amount: 398,
    status: "pending_service",
    createdAt: "2026-11-29 15:10",
  },
  {
    id: "o4",
    orderNo: "202611180042",
    serviceId: "svc-full",
    serviceName: "全程陪诊 6 小时",
    companionId: "c1",
    companionName: "王芳",
    companionInitials: "王芳",
    companionTone: "bg-teal-soft text-teal-dark",
    companionPhone: "13800136688",
    hospitalName: "乐城中医院",
    department: "中医康复",
    meetingPoint: "门诊一楼大厅",
    visitDate: "2026-11-18 周三 下午",
    patientName: "张阿姨",
    patientPhone: "138****6688",
    amount: 298,
    status: "completed",
    reviewed: false,
    createdAt: "2026-11-17 11:05",
  },
  {
    id: "o5",
    orderNo: "202611050011",
    serviceId: "svc-full",
    serviceName: "全程陪诊 6 小时",
    companionId: "c4",
    companionName: "赵敏",
    companionInitials: "赵敏",
    companionTone: "bg-warning-soft text-warning",
    companionPhone: "13600134477",
    hospitalName: "乐城第一人民医院",
    department: "老年病科",
    meetingPoint: "门诊大厅导诊台",
    visitDate: "2026-11-06 周五 上午",
    patientName: "张阿姨",
    patientPhone: "138****6688",
    amount: 298,
    status: "cancelled",
    refundStatus: "refunding",
    cancelReason: "行程有变",
    createdAt: "2026-11-05 08:30",
  },
];

export const INITIAL_REPORTS: MedicalReport[] = [
  {
    id: "rep-1",
    title: "血常规检查报告",
    type: "血常规",
    reportDate: "2026-11-12",
    monthGroup: "2026-11",
    source: "手动上传",
    pages: 2,
    abnormalItems: [
      { name: "γ-谷氨酰转移酶", value: "68", unit: "U/L", direction: "up", statusText: "偏高", reference: "7-45" },
      { name: "总胆固醇", value: "5.8", unit: "mmol/L", direction: "up", statusText: "偏高", reference: "3.1-5.7" },
    ],
  },
  {
    id: "rep-2",
    title: "肝肾功能与血脂生化",
    type: "生化",
    reportDate: "2026-11-04",
    monthGroup: "2026-11",
    source: "手动上传",
    pages: 3,
    abnormalItems: [
      { name: "甘油三酯", value: "2.15", unit: "mmol/L", direction: "up", statusText: "偏高", reference: "0.45-1.70" },
    ],
  },
  {
    id: "rep-3",
    title: "胸部低剂量 CT 影像",
    type: "影像",
    reportDate: "2026-11-01",
    monthGroup: "2026-11",
    source: "活动报名归档",
    pages: 2,
    abnormalItems: [],
  },
  {
    id: "rep-4",
    title: "血常规复查报告",
    type: "血常规",
    reportDate: "2026-10-15",
    monthGroup: "2026-10",
    source: "手动上传",
    pages: 2,
    abnormalItems: [
      { name: "总胆固醇", value: "6.1", unit: "mmol/L", direction: "up", statusText: "偏高", reference: "3.1-5.7" },
    ],
  },
  {
    id: "rep-5",
    title: "乐城年度健康体检报告",
    type: "体检报告",
    reportDate: "2026-10-08",
    monthGroup: "2026-10",
    source: "手动上传",
    pages: 8,
    abnormalItems: [],
  },
  {
    id: "rep-6",
    title: "心内科门诊病历摘要",
    type: "病历",
    reportDate: "2026-08-22",
    monthGroup: "2026-08",
    source: "手动上传",
    pages: 1,
    abnormalItems: [],
  },
];

export const AI_COMPARE_ROWS = [
  { name: "血红蛋白", prev: "126 g/L", curr: "131 g/L", delta: "up" as const, good: true },
  { name: "白细胞", prev: "6.2 ×10⁹", curr: "5.9 ×10⁹", delta: "flat" as const, good: true },
  { name: "血小板", prev: "218 ×10⁹", curr: "224 ×10⁹", delta: "flat" as const, good: true },
  { name: "空腹血糖", prev: "5.9 mmol/L", curr: "5.6 mmol/L", delta: "down" as const, good: true },
  { name: "甘油三酯", prev: "2.35 mmol/L", curr: "2.15 mmol/L", delta: "down" as const, good: true },
  { name: "总胆固醇", prev: "6.1 mmol/L", curr: "5.8 mmol/L", delta: "down" as const, good: true },
];

export const AI_TREND_SERIES = [
  { period: "05月", value: 121 },
  { period: "08月", value: 124 },
  { period: "10月", value: 126 },
  { period: "11月", value: 131 },
];

export const INITIAL_COMPARE_RECORDS: CompareRecord[] = [
  { id: "cmp-1", title: "血常规指标复查对比", comparedAt: "2026-11-12", summary: "血红蛋白稳步回升，总胆固醇小幅回落", leftReportId: "rep-4", rightReportId: "rep-1" },
  { id: "cmp-2", title: "血脂生化与年度体检对比", comparedAt: "2026-11-05", summary: "甘油三酯略高于参考上限，建议清淡饮食复查", leftReportId: "rep-5", rightReportId: "rep-2" },
  { id: "cmp-3", title: "心内科随访与近期复查对比", comparedAt: "2026-10-18", summary: "血压控制平稳，关键指标趋势向好", leftReportId: "rep-6", rightReportId: "rep-4" },
];

export const INITIAL_MEDICATIONS: MedicationRecord[] = [
  { id: "m1", date: "2026-11-30", time: "20:00", name: "阿托伐他汀钙片", dosage: "20mg", frequency: "每日 1 次", note: "睡前温水服用" },
  { id: "m2", date: "2026-11-30", time: "08:00", name: "苯磺酸氨氯地平片", dosage: "5mg", frequency: "每日 1 次", note: "早餐后服用" },
  { id: "m3", date: "2026-11-28", time: "20:00", name: "阿托伐他汀钙片", dosage: "20mg", frequency: "每日 1 次" },
];

export const COMMUNITY_EVENTS: CommunityEvent[] = [
  {
    id: "ev-1",
    title: "乐城冬季健康讲座 · 心血管防护",
    time: "2026-12-06 周日 09:30",
    place: "乐城康养会馆 2 楼多功能厅",
    speaker: "林海涛 主任医师（心内科）",
    remaining: 12,
    capacity: 40,
    category: "健康讲座",
    status: "open",
    cover: lechengHero,
    intro: "针对冬季气温波动与长辈血压血脂管理，现场讲解日常预警信号与合理用药误区，并提供免费血压测量与既往报告一对一咨询。",
    notice: "1. 请提前 15 分钟签到入场；2. 报名时上传的近期检查报告将自动归档至您的病历夹，方便现场医生快速了解情况；3. 活动免费，名额有限。",
  },
  {
    id: "ev-2",
    title: "中医冬季膏方与关节养护沙龙",
    time: "2026-12-12 周六 14:30",
    place: "乐城中医院治未病中心",
    speaker: "陈素梅 副主任中医师",
    remaining: 8,
    capacity: 24,
    category: "养生沙龙",
    status: "open",
    cover: galleryGarden,
    intro: "结合海南冬日气候特点，教您居家艾灸与膝关节保暖操，现场品鉴养心安神茶饮。",
    notice: "建议穿着宽松舒适衣物参与互动体验。",
  },
  {
    id: "ev-4",
    title: "国际医疗开放日 · 特许药械参观",
    time: "2026-12-20 周日 10:00",
    place: "博鳌乐城国际医疗旅游先行区展示中心",
    speaker: "乐城医疗顾问团队",
    remaining: 20,
    capacity: 30,
    category: "开放参观",
    status: "open",
    cover: gallerySuite,
    intro: "跟随顾问走进先行区展示中心，了解特许药械的使用流程、就医路径与费用说明，现场解答长辈与家属的就医疑问。",
    notice: "1. 活动全程步行约 40 分钟，园区提供休息座椅；2. 请携带身份证件入园；3. 家属可陪同一人报名。",
  },
  {
    id: "ev-3",
    title: "家庭急救与居家跌倒预防培训",
    time: "2026-11-15 周日 10:00",
    place: "乐城社区活动中心",
    speaker: "乐城急诊护理团队",
    remaining: 0,
    capacity: 30,
    category: "技能培训",
    status: "ended",
    cover: galleryAtrium,
    intro: "手把手演示居家应急处理与一键呼救流程。",
    notice: "本场活动已圆满结束，可关注后续场次。",
  },
];

export const INITIAL_REGISTRATIONS: RegistrationRecord[] = [
  {
    id: "reg-1",
    eventId: "ev-1",
    eventTitle: "乐城冬季健康讲座 · 心血管防护",
    cover: lechengHero,
    createdAt: "2026-11-29 14:22",
    status: "pending",
    name: "张阿姨",
    roomNo: "3栋 502",
    phone: "13800136688",
    demand: "想咨询胆固醇偏高的饮食与用药调整",
    attachments: ["血常规检查报告.pdf"],
  },
  {
    id: "reg-2",
    eventId: "ev-2",
    eventTitle: "中医冬季膏方与关节养护沙龙",
    cover: hospitalCover,
    createdAt: "2026-11-22 09:40",
    status: "accepted",
    name: "张阿姨",
    roomNo: "3栋 502",
    phone: "13800136688",
    demand: "膝盖偶尔发凉，想听专家建议",
    attachments: [],
    adminNote: "已为您预留前排座位，请携带既往报告到现场",
  },
  {
    id: "reg-3",
    eventId: "ev-3",
    eventTitle: "家庭急救与居家跌倒预防培训",
    cover: hospitalCover,
    createdAt: "2026-11-10 16:05",
    status: "completed",
    name: "张阿姨",
    roomNo: "3栋 502",
    phone: "13800136688",
    demand: "与老伴一起参加学习",
    attachments: [],
  },
];

export const INVITATIONS = [
  { id: "inv-1", name: "罗*山", event: "乐城冬季健康讲座 · 心血管防护", status: "已受理" as const, time: "2026-11-28 11:20" },
  { id: "inv-2", name: "李*芳", event: "乐城冬季健康讲座 · 心血管防护", status: "已报名" as const, time: "2026-11-26 16:45" },
  { id: "inv-3", name: "陈*国", event: "家庭急救与居家跌倒预防培训", status: "已完成" as const, time: "2026-11-11 09:15" },
];

export const COMMISSIONS = [
  { id: "com-1", orderText: "全程陪诊 · 订单尾号 0001", invitee: "罗*山", amount: 80, status: "pending" as const, date: "2026-11-28" },
  { id: "com-2", orderText: "胃肠镜陪护 · 订单尾号 0019", invitee: "李*芳", amount: 160, status: "pending" as const, date: "2026-11-25" },
  { id: "com-3", orderText: "全程陪诊 · 订单尾号 0042", invitee: "陈*国", amount: 80, status: "paid" as const, date: "2026-11-10" },
];
