const cells = "/prototype/src/assets/pathology-cells.jpg";
const heart = "/prototype/src/assets/pathology-heart.jpg";
const dna = "/prototype/src/assets/pathology-dna.jpg";
const eye = "/prototype/src/assets/science-eye.jpg";
const joint = "/prototype/src/assets/science-joint.jpg";
const brain = "/prototype/src/assets/science-brain.jpg";
const lungs = "/prototype/src/assets/science-lungs.jpg";
const liver = "/prototype/src/assets/science-liver.jpg";
export const MEDICAL_TOPICS = [
  {
    id: "oncology",
    title: "肿瘤专区",
    category: "肿瘤专区",
    count: 111,
    image: cells,
    label: "ONCOLOGY",
    intro: "靶向、免疫与细胞治疗",
    detail: "了解靶向治疗、免疫治疗与细胞治疗等医学方向。不同肿瘤的诊疗方案不同，是否适用需由专科医生结合病理结果、疾病分期和个人情况评估。",
  },
  {
    id: "rare",
    title: "罕见病专区",
    category: "罕见病专区",
    count: 16,
    image: dna,
    label: "RARE DISEASES",
    intro: "酶替代、基因治疗",
    detail: "认识罕见病诊断、酶替代与基因治疗等研究和诊疗方向。各类技术有不同的适用条件、风险与可及性，需由相关专科进行评估。",
  },
  {
    id: "cardiovascular",
    title: "心脑血管专区",
    category: "心脑血管专区",
    count: 69,
    image: heart,
    label: "CARDIOVASCULAR",
    intro: "瓣膜、起搏、消融",
    detail: "了解心脏瓣膜、起搏器与消融等诊疗方向。治疗选择需要结合症状与检查结果；持续胸痛、突发肢体无力或呼吸困难应及时就医。",
  },
  {
    id: "eyes",
    title: "眼科专区",
    category: "眼科专区",
    count: 88,
    image: eye,
    label: "OPHTHALMOLOGY",
    intro: "屈光、白内障、眼底",
    detail: "认识屈光问题、白内障与眼底疾病的检查及诊疗方向。视力变化的原因各不相同，需要眼科医生检查后制定方案。",
  },
  {
    id: "orthopedics",
    title: "骨科与关节专区",
    category: "骨科与关节专区",
    count: 36,
    image: joint,
    label: "BONE & JOINT",
    intro: "膝骨关节炎、软骨修复",
    detail: "了解膝骨关节炎、软骨修复与关节健康管理等方向。康复、药物或手术等方案需依据关节功能、影像结果和个人情况选择。",
  },
  {
    id: "neurology",
    title: "神经专区",
    category: "神经专区",
    count: 34,
    image: brain,
    label: "NEUROLOGY",
    intro: "帕金森、癫痫、阿尔茨海默",
    detail: "认识帕金森病、癫痫与阿尔茨海默病等神经系统疾病。症状、病程和诊疗方式因人而异，需由神经专科医生综合判断。",
  },
  {
    id: "respiratory",
    title: "呼吸与过敏专区",
    category: "呼吸与过敏专区",
    count: 19,
    image: lungs,
    label: "RESPIRATORY CARE",
    intro: "哮喘、慢阻肺、过敏",
    detail: "了解哮喘、慢性阻塞性肺疾病与过敏相关的检查及管理方向。呼吸症状需查明原因，用药和长期管理应遵循医生指导。",
  },
  {
    id: "digestive",
    title: "消化与肝病专区",
    category: "消化与肝病专区",
    count: 22,
    image: liver,
    label: "DIGESTIVE HEALTH",
    intro: "肝硬化、肝病管理",
    detail: "了解肝硬化、慢性肝病与消化系统健康管理等方向。细胞治疗等技术的适应证、证据与可及性需专业评估，不能替代规范诊疗。",
  },
];
