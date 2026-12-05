import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { MotionConfig, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Microscope, Pill, ScanLine } from "lucide-react";
const lechengHero = "/prototype/src/assets/lecheng-hero.jpg";
import { MEDICAL_TOPICS as topics } from "@/data/medical-topics";
import { HOSPITALS } from "@/data/mock";
import { usePrototype } from "@/context/prototype-context";
import { Button } from "@/components/ui/button";

const LECHENG_INNOVATION_STATS = [
  {
    value: "600",
    unit: "+",
    title: "特许药械",
    descriptor: "创新药品与医疗器械",
    eyebrow: "INNOVATIVE ACCESS",
    icon: Pill,
    tone: "sand",
  },
  {
    value: "58",
    unit: "项",
    title: "生物医疗新技术",
    descriptor: "前沿技术临床转化",
    eyebrow: "BIOMEDICAL TECHNOLOGY",
    icon: Microscope,
    tone: "forest",
  },
] as const;

function LechengInnovationStats() {
  const { push } = usePrototype();

  return (
    <section className="mt-10 border-t border-border px-5 pt-7" aria-labelledby="lecheng-resource-title">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="font-num text-[11px] tracking-[0.2em] text-primary">INNOVATION AT A GLANCE</p>
          <h2 id="lecheng-resource-title" className="mt-1 text-[21px] font-semibold text-ink">乐城特许药械清单</h2>
        </div>
        <span className="mb-1 rounded-full border border-primary/20 bg-primary/5 px-2.5 py-1 font-num text-[9px] tracking-[0.12em] text-primary">2 个资源方向</span>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {LECHENG_INNOVATION_STATS.map((stat, index) => {
          const Icon = stat.icon;
          const resourceId = index === 0 ? "medicines" : "technology";
          return (
            <motion.button
              key={stat.title}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileTap={{ scale: 0.97 }}
              onClick={() => push({ name: "medicalResourceDetail", resourceId })}
              className={`lecheng-resource-card lecheng-resource-card--compact lecheng-resource-card--${stat.tone} w-full text-left transition-transform hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`}
              aria-label={`查看${stat.title}详情`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="lecheng-resource-eyebrow">{stat.eyebrow}</p>
                <span className="lecheng-resource-icon" aria-hidden="true"><Icon className="h-4 w-4" strokeWidth={1.6} /></span>
              </div>
              <p className="lecheng-resource-metric lecheng-resource-metric--compact mt-5 font-num">
                <span>{stat.value}</span><span className="lecheng-resource-unit">{stat.unit}</span>
              </p>
              <h3 className="mt-2 text-[14px] font-semibold leading-5">{stat.title}</h3>
              <div className="mt-3 flex items-center justify-between gap-2 text-[10px] leading-4 opacity-75">
                <span>{stat.descriptor}</span><ArrowRight aria-hidden="true" className="size-4 shrink-0" />
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}

export function LechengExperience() {
  const { openPortalHome, push } = usePrototype();
  const [carouselRef, carousel] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps" });
  const [topicIndex, setTopicIndex] = useState(0);

  useEffect(() => {
    if (!carousel) return;
    const select = () => setTopicIndex(carousel.selectedScrollSnap());
    select();
    carousel.on("select", select);
    return () => {
      carousel.off("select", select);
    };
  }, [carousel]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="lecheng-experience pb-24">
        <section className="relative aspect-[4/3] overflow-hidden bg-ink" aria-label="乐城园区影像">
          <img
            src={lechengHero}
            alt="乐城医养园区风貌示意"
            width={1088}
            height={608}
            className="h-full w-full object-cover"
          />
          <div className="lecheng-video-shade absolute inset-0" />
        </section>

        <section className="px-5 py-7" aria-labelledby="lecheng-intro">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              onClick={openPortalHome}
              aria-label="返回首页"
              className="h-8 shrink-0 gap-1.5 rounded-full border border-border bg-card px-3 text-[13px] font-medium text-ink hover:bg-teal-soft"
            >
              <ArrowLeft className="h-4 w-4" />
              返回
            </Button>
            <p className="font-num text-[11px] text-primary">A NEW PERSPECTIVE ON CARE</p>
          </div>
          <h2 id="lecheng-intro" className="mt-2 text-[24px] font-semibold leading-snug text-ink">
            乐城介绍
          </h2>
          <p className="mt-3 text-[15px] leading-7 text-foreground">
            博鳌乐城国际医疗旅游先行区，让前沿医疗与温暖照护在这里相遇。从了解医疗资源，到规划就医行程，陪您从容迈出每一步。
          </p>
          <div className="mt-5 grid grid-cols-3 divide-x divide-border border-y border-border py-3.5 text-center text-[13px] font-medium text-primary">
            <span>国际医疗</span>
            <span>特许药械</span>
            <span>医养相伴</span>
          </div>
        </section>

        <section className="pb-7" aria-labelledby="pathology-title">
          <div className="mb-4 flex items-end justify-between px-5">
            <div>
              <p className="font-num text-[11px] text-primary">SCIENCE, MADE HUMAN</p>
              <h2 id="pathology-title" className="mt-1 text-[21px] font-semibold text-ink">
                疾病与技术
              </h2>
            </div>
            <span className="font-num text-[13px] text-muted-foreground">
              0{topicIndex + 1} / 0{topics.length}
            </span>
          </div>
          <div ref={carouselRef} className="overflow-hidden" aria-label="医疗专区卡片">
            <div className="flex touch-pan-y gap-3 px-5">
              {topics.map((topic, index) => (
                <article
                  key={topic.id}
                  className="science-card relative min-w-0 shrink-0 basis-[88%] overflow-hidden rounded-lg"
                  aria-label={topic.category}
                >
                  <Button variant="ghost" className="absolute inset-0 z-10 h-full w-full rounded-lg p-0 hover:bg-transparent" aria-label={`打开${topic.category}详情`} onClick={() => push({ name: "medicalZoneDetail", topicId: topic.id })}><span className="sr-only">打开{topic.category}详情</span></Button>
                  <div className="relative h-[190px] overflow-hidden">
                    <img
                      src={topic.image}
                      alt={topic.category + "医学概念示意图，非真实病理影像"}
                      width={1024}
                      height={672}
                      loading="lazy"
                      draggable={false}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-4 top-3 flex items-center gap-1.5 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] text-primary-foreground">
                      <ScanLine className="h-3 w-3" />
                      医学视野
                    </span>
                    <span className="absolute right-4 top-3 font-num text-[12px] text-primary-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="font-num text-[11px] text-teal-light">{topic.label}</p>
                    <h3 className="mt-1 text-[22px] font-semibold leading-8 text-primary-foreground">
                      {topic.title}
                    </h3>
                    <p className="mt-1 text-[14px] leading-6 text-primary-foreground/90">
                      {topic.intro}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-primary-foreground/20 pt-3">
                      <span className="text-[12px] text-primary-foreground/90">
                        <span className="font-num mr-1 text-[20px] font-medium">{topic.count}</span> 个项目
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-primary-foreground/30 text-primary-foreground" aria-hidden="true"><ArrowUpRight className="h-5 w-5" /></span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <p className="mt-3 px-5 text-[11px] leading-5 text-muted-foreground">科普不替代专业诊疗。</p>
        </section>

        <section className="border-t border-border px-5 pt-6" aria-labelledby="hospital-title">
          <div className="flex items-end justify-between">
            <div>
              <p className="font-num text-[11px] text-primary">PLACES FOR BETTER CARE</p>
              <h2 id="hospital-title" className="mt-1 text-[21px] font-semibold text-ink">
                发现乐城医院
              </h2>
            </div>
            <Button
              variant="ghost"
              size="icon"
              aria-label="查看全部医院"
              onClick={() => push({ name: "hospitalList" })}
            >
              <ArrowUpRight />
            </Button>
          </div>
          <ul
            className="hospital-gallery -mx-5 mt-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-label="乐城医院"
          >
            {HOSPITALS.map((hospital, index) => (
              <motion.li
                key={hospital.id}
                className="w-[72%] shrink-0 snap-start"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: Math.min(index, 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  type="button"
                  onClick={() => push({ name: "lechengHospitalDetail", hospitalId: hospital.id })}
                  className="group flex w-full flex-col gap-3 text-left focus-visible:outline-none"
                >
                  <span className="block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-muted ring-offset-2 ring-offset-background group-focus-visible:ring-2 group-focus-visible:ring-primary">
                    <img
                      src={hospital.cover}
                      alt=""
                      draggable={false}
                      width={1088}
                      height={1360}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="text-pretty text-[16px] font-medium leading-snug text-ink">{hospital.name}</span>
                </button>
              </motion.li>
            ))}
          </ul>
        </section>

        <LechengInnovationStats />
      </div>
    </MotionConfig>
  );
}
