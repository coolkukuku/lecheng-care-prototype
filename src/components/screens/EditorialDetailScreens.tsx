import { useEffect, useState, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { MotionConfig, motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, MapPin, ShieldCheck, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrototype } from "@/context/prototype-context";
import { MEDICAL_TOPICS } from "@/data/medical-topics";
import { HOSPITALS } from "@/data/mock";
const hospitalAerial = "/prototype/src/assets/hospital-aerial.jpg";
const hospitalAtrium = "/prototype/src/assets/hospital-gallery-atrium.jpg";
const hospitalSuite = "/prototype/src/assets/hospital-gallery-suite.jpg";
const hospitalGarden = "/prototype/src/assets/hospital-gallery-garden.jpg";
function SectionHeading({ number, label, title }: { number: string; label: string; title: string }) {
  return <div className="mb-5 flex items-start gap-4">
    <span className="font-num pt-1 text-[13px] text-primary">{number}</span>
    <div><p className="font-num text-[11px] text-muted-foreground">{label}</p>
      <h2 className="mt-1 text-[23px] font-medium leading-8 text-ink">{title}</h2></div>
  </div>;
}

function EditorialFrame({ image, alt, children, action }: {
  image: string; alt: string; children: ReactNode; action: ReactNode;
}) {
  const { pop } = usePrototype();
  return <div className="relative flex h-full flex-col bg-background">
    <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto pb-28">
      <figure className="relative m-0 h-[282px] w-full overflow-hidden bg-teal-dark">
        <img src={image} alt={alt} width={1024} height={672} className="h-full w-full object-cover" />
        <div className="editorial-aerial-shade pointer-events-none absolute inset-0" />
        <div className="absolute inset-x-4 top-14 flex items-center justify-between">
          <Button variant="outline" size="icon" className="h-10 w-10 rounded-full border-border bg-card text-ink shadow-sm hover:bg-teal-soft" aria-label="返回走进乐城" onClick={pop}><ArrowLeft className="h-4.5 w-4.5" /></Button>
        </div>
        <figcaption className="absolute bottom-3 left-5 bg-ink px-2 py-1 text-[10px] text-primary-foreground">{alt}</figcaption>
      </figure>
      {children}
    </div>
    <div className="absolute inset-x-0 bottom-0 border-t border-border bg-card px-6 py-3">{action}</div>
  </div>;
}

export function MedicalZoneDetailScreen({ topicId }: { topicId: string }) {
  const { switchTab } = usePrototype();
  const topic = MEDICAL_TOPICS.find((item) => item.id === topicId);
  if (!topic) return null;
  const directions = topic.intro.split(/[、，]/);
  return <EditorialFrame image={topic.image} alt="医学概念示意 · 非真实病理影像"
    action={<Button className="h-12 w-full justify-between rounded-sm px-5 text-[15px]" onClick={() => switchTab("companion")}>咨询医疗专区<ArrowUpRight /></Button>}>
    <header className="px-6 py-7">
      <p className="font-num text-[12px] text-primary">{topic.label} / MEDICAL ZONE</p>
      <h1 className="mt-3 text-[30px] font-medium leading-[1.4] text-ink">{topic.title}</h1>
      <p className="mt-3 text-[17px] leading-7 text-muted-foreground">{topic.intro}</p>
    </header>
    <div className="mx-6 flex items-center gap-5 border-y border-border py-5">
      <span className="font-num text-[48px] font-light leading-none text-primary">{topic.count}</span>
      <div><p className="text-[15px] text-ink">参考项目</p><p className="mt-1 text-[11px] text-muted-foreground">演示数量 · 非实时可预约项目</p></div>
    </div>
    <section className="px-6 py-7"><SectionHeading number="01" label="A CLOSER LOOK" title="认识这一医学领域" />
      <p className="text-[16px] leading-8 text-foreground">{topic.detail}</p>
    </section>
    <section className="border-y border-border bg-teal-soft px-6 py-7"><SectionHeading number="02" label="FIELDS OF CARE" title="关注的诊疗方向" />
      {directions.map((direction, index) => <div key={direction} className="flex items-center justify-between border-t border-primary/15 py-4">
        <h3 className="text-[18px] font-medium text-ink">{direction}</h3><span className="font-num text-[12px] text-primary">0{index + 1}</span>
      </div>)}
    </section>
    <section className="px-6 pt-7"><SectionHeading number="03" label="BEFORE YOUR VISIT" title="让下一步更从容" />
      <p className="text-[16px] leading-8 text-foreground">准备已有的检查报告、病历与用药清单。由专科医生评估适用方向，再了解可及性、风险与就医安排。</p>
      <Button variant="link" className="mt-3 h-11 px-0 text-[15px]" onClick={() => switchTab("companion")}>与咨询顾问沟通<ArrowUpRight /></Button>
    </section>
  </EditorialFrame>;
}

export function EditorialHospitalDetailScreen({ hospitalId }: { hospitalId: string }) {
  const { pop, switchTab, setPreselectedHospitalId } = usePrototype();
  const hospital = HOSPITALS.find((item) => item.id === hospitalId);
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps" });
  const [galleryIndex, setGalleryIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setGalleryIndex(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  if (!hospital) return null;

  const book = () => {
    setPreselectedHospitalId(hospital.id);
    switchTab("companion");
  };

  const galleryItems = [
    { id: "atrium", src: hospitalAtrium, tag: "ATRIUM", title: "阳光门诊中庭", desc: "宽敞明亮的导诊与静候空间" },
    { id: "suite", src: hospitalSuite, tag: "CONSULTATION", title: "专科独立诊室", desc: "私密舒缓的一对一问诊环境" },
    { id: "garden", src: hospitalGarden, tag: "COURTYARD", title: "康养疗愈庭院", desc: "无障碍连廊与滨海绿意步道" },
    { id: "campus", src: hospital.cover, tag: "CAMPUS", title: "院区建筑外景", desc: "现代医养结合综合建筑群" },
  ];

  const infoColumns = [
    { label: "ADDRESS", title: "院区地址", value: hospital.address, icon: MapPin },
    { label: "SPECIALTY", title: "专业方向", value: hospital.departments.join(" · "), icon: Stethoscope },
    { label: "GRADE", title: "院区资质", value: `${hospital.level} · ${hospital.medicare ? "医保定点" : "医疗机构"}`, icon: ShieldCheck },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex h-full flex-col bg-background">
        <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto pb-28">
          {/* 1. 顶部医院俯瞰大图 */}
          <figure className="relative m-0 h-[252px] w-full overflow-hidden bg-teal-dark">
            <motion.img
              src={hospitalAerial}
              alt={`${hospital.name}俯瞰示意图`}
              width={1024}
              height={768}
              initial={{ scale: 1.04, opacity: 0.92 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="h-full w-full object-cover"
            />
            <div className="editorial-aerial-shade pointer-events-none absolute inset-0" />
            <div className="absolute inset-x-4 top-14 flex items-center justify-between">
              <Button
                variant="outline"
                size="icon"
                onClick={pop}
                aria-label="返回走进乐城"
                className="h-10 w-10 rounded-full border-border bg-card text-ink shadow-sm hover:bg-teal-soft"
              >
                <ArrowLeft className="h-4.5 w-4.5" />
              </Button>
            </div>
            <figcaption className="absolute bottom-3.5 left-5 font-num text-[11px] tracking-[0.16em] text-primary-foreground">
              BOAO LECHENG · MEDICAL CAMPUS
            </figcaption>
          </figure>

          {/* 2. 欧美杂志风标题区 */}
          <motion.header
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="px-5 pb-5 pt-6"
          >
            <p className="font-num text-[11px] tracking-[0.14em] text-primary">HOSPITAL PROFILE</p>
            <h1 className="mt-2 text-[26px] font-semibold leading-[1.3] tracking-tight text-ink">
              {hospital.name}
            </h1>
            <p className="mt-2.5 text-[14px] leading-6 text-muted-foreground">{hospital.intro}</p>
          </motion.header>

          {/* 3. 一行 3 栏核心介绍（地址 / 专业方向 / 资质） */}
          <motion.section
            aria-label="医院核心信息"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: "easeOut" }}
            className="mx-5 overflow-hidden rounded-xl border border-border bg-card"
          >
            <div className="grid grid-cols-3 divide-x divide-border">
              {infoColumns.map((col) => {
                const Icon = col.icon;
                return (
                  <div key={col.label} className="flex flex-col px-3 py-4">
                    <div className="flex items-center gap-1.5 text-primary">
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="font-num text-[9px] tracking-[0.1em]">{col.label}</span>
                    </div>
                    <p className="mt-1.5 text-[11px] font-medium text-muted-foreground">{col.title}</p>
                    <p className="mt-1 text-[13px] font-medium leading-[1.45] text-ink">{col.value}</p>
                  </div>
                );
              })}
            </div>
          </motion.section>

          {/* 4. 院区图片展示画廊（Embla 横滑） */}
          <section aria-label="院区图片展示" className="mt-7">
            <div className="mb-3.5 flex items-end justify-between px-5">
              <div>
                <p className="font-num text-[10px] tracking-[0.16em] text-primary">CAMPUS GALLERY</p>
                <h2 className="mt-0.5 text-[19px] font-semibold leading-tight text-ink">院区环境一览</h2>
              </div>
              <span className="font-num text-[12px] text-muted-foreground">
                0{galleryIndex + 1} / 0{galleryItems.length}
              </span>
            </div>

            <div ref={emblaRef} className="overflow-hidden pl-5">
              <div className="flex gap-3.5 pr-5">
                {galleryItems.map((item) => (
                  <article
                    key={item.id}
                    className="editorial-gallery-card min-w-0 flex-[0_0_82%] overflow-hidden rounded-xl"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-teal-soft">
                      <img
                        src={item.src}
                        alt={`${item.title} · 示意图片`}
                        loading="lazy"
                        width={992}
                        height={672}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 px-3.5 py-3">
                      <div className="min-w-0">
                        <p className="font-num text-[10px] tracking-[0.12em] text-primary">{item.tag}</p>
                        <h3 className="mt-0.5 truncate text-[15px] font-medium text-ink">{item.title}</h3>
                        <p className="mt-0.5 truncate text-[12px] text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* 5. 底部陪诊咨询栏 */}
        <div className="absolute inset-x-0 bottom-0 border-t border-border bg-card px-5 py-3.5">
          <motion.div whileTap={{ scale: 0.985 }}>
            <Button
              onClick={book}
              className="h-12 w-full justify-between rounded-xl px-5 text-[15px] font-medium"
            >
              <span>陪诊咨询</span>
              <span className="flex items-center gap-1 font-num text-[12px] opacity-90">
                BOOK CARE
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Button>
          </motion.div>
        </div>
      </div>
    </MotionConfig>
  );
}
