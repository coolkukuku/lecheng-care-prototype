import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { COMMUNITY_EVENTS, type CommunityEvent } from "@/data/mock";
import { usePrototype } from "@/context/prototype-context";
import { Button } from "@/components/ui/button";

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

/** Splits "2026-12-06 周日 09:30" into editorial date parts. */
export function eventDateParts(time: string) {
  const [date = "", weekday = "", clock = ""] = time.split(" ");
  const [, month = "1", day = "1"] = date.split("-");
  return {
    day: day.padStart(2, "0"),
    month: MONTHS[Number(month) - 1] ?? "",
    monthCn: `${Number(month)}月`,
    weekday,
    clock,
  };
}

export function useEventRegistered() {
  const { registrations } = usePrototype();
  return (eventId: string) => registrations.some((r) => r.eventId === eventId);
}

export function SeatMeter({ ev }: { ev: CommunityEvent }) {
  const taken = Math.max(0, ev.capacity - ev.remaining);
  const ratio = ev.capacity > 0 ? Math.min(1, taken / ev.capacity) : 1;
  return (
    <div className="min-w-0 flex-1">
      <div className="flex items-baseline justify-between gap-2 text-[12px] text-muted-foreground">
        <span>
          {ev.status === "open" ? (
            <>
              剩余 <span className="font-num text-[17px] font-semibold text-primary">{ev.remaining}</span> / {ev.capacity} 席
            </>
          ) : (
            "本场已结束"
          )}
        </span>
      </div>
      <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-muted" aria-hidden="true">
        <div className="event-seat-fill h-full rounded-full" style={{ width: `${Math.round(ratio * 100)}%` }} />
      </div>
    </div>
  );
}

/** Editorial events block at the end of the Lecheng experience. */
export function LechengEventCenter() {
  const { push, requireAuth } = usePrototype();
  const isRegistered = useEventRegistered();
  const open = COMMUNITY_EVENTS.filter((e) => e.status === "open").sort((a, b) => a.time.localeCompare(b.time));
  const featured = open[0];
  const upcoming = open.slice(1, 3);
  if (!featured) return null;
  const fd = eventDateParts(featured.time);
  const featuredRegistered = isRegistered(featured.id);

  return (
    <section className="mt-10 border-t border-border px-5 pt-7" aria-labelledby="event-center-title">
      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="font-num text-[11px] text-primary">GATHER · LEARN · LIVE WELL</p>
          <h2 id="event-center-title" className="mt-1 text-[21px] font-semibold text-ink">
            乐城活动中心
          </h2>
        </div>
        <Button
          variant="ghost"
          className="h-9 shrink-0 gap-1 px-2 text-[13px] font-medium text-primary hover:bg-teal-soft"
          onClick={() => push({ name: "eventList" })}
        >
          全部活动 <ArrowUpRight className="h-4 w-4" />
        </Button>
      </div>
      <p className="mt-2 text-[14px] leading-6 text-muted-foreground">
        讲座、沙龙与开放日，与医生面对面，和同伴一起养护健康。
      </p>

      <motion.article
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="event-feature mt-5 overflow-hidden rounded-lg bg-card"
        aria-label={`精选活动：${featured.title}`}
      >
        <div className="relative h-[220px] overflow-hidden">
          <img
            src={featured.cover}
            alt={featured.title + "活动示意图"}
            width={1088}
            height={608}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="event-feature-shade absolute inset-0" />
          <div className="absolute left-4 top-4 flex flex-col items-center rounded-md bg-card px-3 py-2 text-center">
            <span className="font-num text-[26px] font-semibold leading-none text-ink">{fd.day}</span>
            <span className="font-num mt-1 text-[10px] tracking-[0.18em] text-primary">{fd.month}</span>
          </div>
          <span className="absolute right-4 top-4 rounded-full bg-ink/45 px-2.5 py-1 text-[11px] text-primary-foreground">
            {featured.category}
          </span>
          <div className="absolute inset-x-4 bottom-4 text-primary-foreground">
            <p className="font-num text-[11px] tracking-[0.2em] text-primary-foreground/80">FEATURED · {fd.weekday} {fd.clock}</p>
            <h3 className="mt-1 text-[19px] font-semibold leading-7">{featured.title}</h3>
            <p className="mt-1 flex items-center gap-1 text-[12px] text-primary-foreground/85">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{featured.place}</span>
            </p>
          </div>
          <Button
            variant="ghost"
            className="absolute inset-0 h-full w-full rounded-none p-0 hover:bg-transparent"
            aria-label={`查看${featured.title}详情`}
            onClick={() => push({ name: "eventDetail", eventId: featured.id })}
          >
            <span className="sr-only">查看活动详情</span>
          </Button>
        </div>
        <div className="flex items-center gap-4 px-4 py-4">
          <SeatMeter ev={featured} />
          {featuredRegistered ? (
            <Button
              variant="outline"
              className="h-11 shrink-0 rounded-full border-primary px-5 text-[14px] font-semibold text-primary hover:bg-teal-soft"
              onClick={() => push({ name: "myRegistrations" })}
            >
              已报名 · 查看
            </Button>
          ) : (
            <Button
              className="h-11 shrink-0 rounded-full px-6 text-[14px] font-semibold"
              onClick={() => requireAuth(() => push({ name: "eventRegister", eventId: featured.id }))}
            >
              立即报名
            </Button>
          )}
        </div>
      </motion.article>

      {upcoming.length > 0 && (
        <div className="mt-6">
          <p className="font-num text-[11px] tracking-[0.2em] text-muted-foreground">UP NEXT</p>
          <ul className="mt-2 divide-y divide-border border-y border-border">
            {upcoming.map((ev) => {
              const d = eventDateParts(ev.time);
              return (
                <li key={ev.id}>
                  <button
                    type="button"
                    onClick={() => push({ name: "eventDetail", eventId: ev.id })}
                    className="grid w-full grid-cols-[52px_minmax(0,1fr)_auto] items-center gap-3 py-4 text-left"
                    aria-label={`查看${ev.title}详情`}
                  >
                    <span className="flex flex-col items-start border-r border-border pr-3">
                      <span className="font-num text-[24px] font-semibold leading-none text-ink">{d.day}</span>
                      <span className="font-num mt-1 text-[10px] tracking-[0.16em] text-primary">{d.month}</span>
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[15px] font-semibold text-ink">{ev.title}</span>
                      <span className="mt-1 block truncate text-[12px] text-muted-foreground">
                        {ev.category} · {d.weekday} {d.clock} · 余 {ev.remaining} 席
                      </span>
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-primary" aria-hidden="true">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

    </section>
  );
}
