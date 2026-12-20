import { useState, useMemo, useCallback } from "react";
import {
  format,
  isSameMonth,
  isSameDay,
  isToday,
  addMonths,
  subMonths,
  startOfDay,
  endOfMonth,
} from "date-fns";
import { DayPicker } from "react-day-picker";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { events, eventsEnabled, type UaisEvent, eventTypeColor } from "@/data/events";
import { cn } from "@/lib/utils";

const semesters = ["Fall 2026", "Winter 2027"] as const;

const semesterRange: Record<string, { start: Date; end: Date }> = {
  "Fall 2026": { start: new Date(2026, 8, 1), end: new Date(2026, 11, 31) },
  "Winter 2027": { start: new Date(2027, 0, 1), end: new Date(2027, 3, 30) },
};

/** First event on or after `now` (day-granular), in date order. */
function getNextUpcomingEvent(now: Date, pool: UaisEvent[]): UaisEvent | undefined {
  const start = startOfDay(now);
  return [...pool]
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .find((e) => e.date >= start);
}

/** Semester + month to open on: today's, clamped into the nearest semester
 *  range so the calendar never opens on a month outside the displayed range.
 *  If this month has no events at all, open on the next upcoming event instead. */
function getInitialView(now: Date): { semester: string; month: Date } {
  if (!events.some((e) => isSameMonth(e.date, now))) {
    const next = getNextUpcomingEvent(now, events);
    if (next) {
      return {
        semester: next.semester,
        month: new Date(next.date.getFullYear(), next.date.getMonth(), 1),
      };
    }
  }
  const semester =
    semesters.find((s) => now >= semesterRange[s].start && now <= semesterRange[s].end) ??
    (now < semesterRange[semesters[0]].start
      ? semesters[0]
      : semesters[semesters.length - 1]);
  const { start, end } = semesterRange[semester];
  const clamped = now < start ? start : now > end ? end : now;
  return { semester, month: new Date(clamped.getFullYear(), clamped.getMonth(), 1) };
}

const colorVar: Record<string, string> = {
  blue: "var(--uais-blue)",
  green: "var(--uais-green)",
  yellow: "var(--uais-yellow)",
  red: "var(--uais-red)",
  orange: "var(--uais-orange)",
  pink: "var(--uais-pink)",
};

const eventTypeLabel: Record<UaisEvent["type"], string> = {
  Talk: "Talk",
  Workshop: "Workshop",
  Social: "Social",
  Hackathon: "Hackathon",
  Other: "Other",
};

function getEventsForDay(date: Date) {
  return events.filter((e) => isSameDay(e.date, date));
}

export default function EventsCalendar() {
  const [semester, setSemester] = useState<string>(() => getInitialView(new Date()).semester);
  const [month, setMonth] = useState<Date>(() => getInitialView(new Date()).month);

  const semesterEvents = useMemo(
    () => events.filter((e) => e.semester === semester),
    [semester],
  );

  const eventsInCurrentMonth = useMemo(
    () => semesterEvents.filter((e) => isSameMonth(e.date, month)),
    [semesterEvents, month],
  );

  const eventsForSelectedDay = useMemo(() => {
    return eventsInCurrentMonth;
  }, [eventsInCurrentMonth]);

  // Empty displayed month (e.g. browsed to one with nothing scheduled):
  // fall back to the next upcoming event overall, if any.
  const nextUpcomingEvent = useMemo(() => {
    if (eventsInCurrentMonth.length > 0) return undefined;
    return getNextUpcomingEvent(endOfMonth(month), events);
  }, [eventsInCurrentMonth, month]);

  const hasEventModifier = useCallback(
    (date: Date) => semesterEvents.some((e) => isSameDay(e.date, date)),
    [semesterEvents],
  );

  const handleSemesterChange = (s: string) => {
    setSemester(s);
    setMonth(semesterRange[s].start);
  };

  const goNextMonth = () => {
    const next = addMonths(month, 1);
    const range = semesterRange[semester];
    if (next > range.end) return;
    setMonth(next);
  };

  const goPrevMonth = () => {
    const prev = subMonths(month, 1);
    const range = semesterRange[semester];
    if (prev < range.start) return;
    setMonth(prev);
  };

  if (!eventsEnabled) return null;

  return (
    <section className="container py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs mono text-muted-foreground uppercase tracking-widest">
            Events Calendar
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-1">
            Upcoming Events
          </h2>
          <p className="text-muted-foreground mt-1">
            Fall 2026 &mdash; Winter 2027
          </p>
        </div>

        <div className="flex gap-2">
          {semesters.map((s) => (
            <button
              key={s}
              onClick={() => handleSemesterChange(s)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium border transition",
                semester === s
                  ? "bg-foreground text-background border-foreground"
                  : "border-border text-muted-foreground hover:border-foreground/40",
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        {/* Calendar */}
        <div className="lg:col-span-3">
          <div className="card-surface p-4 md:p-6">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={goPrevMonth}
                className="h-8 w-8 rounded-full border border-border grid place-items-center hover:border-foreground/40 transition disabled:opacity-30"
                disabled={month <= semesterRange[semester].start}
                aria-label="Previous month"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="font-display text-lg font-semibold">
                {format(month, "MMMM yyyy")}
              </span>
              <button
                onClick={goNextMonth}
                className="h-8 w-8 rounded-full border border-border grid place-items-center hover:border-foreground/40 transition disabled:opacity-30"
                disabled={month >= semesterRange[semester].end}
                aria-label="Next month"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

<DayPicker
                month={month}
                onMonthChange={setMonth}
                showOutsideDays={false}
                modifiers={{ hasEvent: hasEventModifier }}
                modifiersClassNames={{
                  hasEvent: "font-semibold",
                }}
                disabled={[
                  { before: semesterRange[semester].start },
                  { after: semesterRange[semester].end },
                ]}
                components={{
                  DayContent: (props) => {
                    const dayEvents = semesterEvents.filter((e) =>
                      isSameDay(e.date, props.date),
                    );
                    return (
                      <div className="relative flex flex-col items-center justify-center h-full w-full pb-0.5">
                        <span
                          className={cn(
                            "leading-none",
                            isToday(props.date) && "font-bold underline underline-offset-4",
                          )}
                        >
                          {format(props.date, "d")}
                        </span>
                        {dayEvents.length > 0 && (
                          <div className="flex flex-col gap-[1.5px] mt-[2px] w-full px-1">
                            {dayEvents.map((e) => (
                              <span
                                key={e.id}
                                className="w-full h-[2.5px] rounded-sm"
                                style={{
                                  backgroundColor: `hsl(${colorVar[eventTypeColor[e.type]]})`,
                                }}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  },
                }}
                className="w-full"
                classNames={{
                  months: "w-full",
                  month: "w-full",
                  caption: "sr-only",
                  table: "w-full border-collapse",
                  head_row: "flex justify-around mb-1",
                  head_cell:
                    "w-11 text-xs font-medium text-muted-foreground text-center",
                  row: "flex justify-around my-0.5",
                  cell: cn(
                    "h-11 w-11 text-sm text-center p-0 relative",
                    "[&:has([aria-selected])]:bg-transparent",
                    "first:[&:has([aria-selected])]:rounded-none",
                    "last:[&:has([aria-selected])]:rounded-none",
                    "focus-within:relative focus-within:z-20",
                  ),
                  day: cn(
                    "h-11 w-11 p-0 font-normal rounded-none hover:bg-accent/20 transition",
                    "disabled:opacity-20 disabled:pointer-events-none",
                  ),
                  day_today: "text-foreground font-semibold",
                  day_outside: "text-muted-foreground opacity-30",
                }}
              />

            <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4 pt-4 border-t border-border">
              {(Object.entries(eventTypeLabel) as [UaisEvent["type"], string][]).map(
                ([type, label]) => (
                  <span key={type} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span
                      className="inline-block rounded-sm"
                      style={{
                        width: 12,
                        height: 3,
                        backgroundColor: `hsl(${colorVar[eventTypeColor[type]]})`,
                      }}
                    />
                    {label}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>

        {/* Event list */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-display text-lg font-semibold">
            {eventsForSelectedDay?.length === 0 && nextUpcomingEvent
              ? "Next upcoming event"
              : `Events in ${format(month, "MMMM yyyy")}`}
          </h3>

          <div className="space-y-3 max-h-[480px] overflow-y-auto scrollbar-minimal pr-1 pt-1">
            {eventsForSelectedDay?.length === 0 && !nextUpcomingEvent && (
              <p className="text-sm text-muted-foreground">
                No events scheduled for this month.
              </p>
            )}

            {nextUpcomingEvent && <EventCard event={nextUpcomingEvent} />}

            {eventsForSelectedDay &&
              eventsForSelectedDay.map((e) => (
                <EventCard key={e.id} event={e} />
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function EventCard({ event: e }: { event: UaisEvent }) {
  const glowColor = colorVar[eventTypeColor[e.type]];
  const hoverShadow = `0 0 0 1px hsl(${glowColor} / 0.4), 0 10px 40px -10px hsl(${glowColor} / 0.3)`;

  return (
    <div
      className="card-surface p-4 transition-all duration-300 hover:-translate-y-1"
      style={{
        boxShadow: "none",
      }}
      onMouseEnter={(event) => {
        event.currentTarget.style.boxShadow = hoverShadow;
      }}
      onMouseLeave={(event) => {
        event.currentTarget.style.boxShadow = "none";
      }}
    >
      <div className="flex items-start gap-3">
        <span
          className="mt-1.5 shrink-0 inline-block rounded-sm"
          style={{
            width: 14,
            height: 3,
            backgroundColor: `hsl(${colorVar[eventTypeColor[e.type]]})`,
          }}
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs mono text-muted-foreground">
              {e.dateLabel}
            </span>
            {e.time && (
              <>
                <span className="text-xs text-muted-foreground">&middot;</span>
                <span className="text-xs mono text-muted-foreground">
                  {e.time}
                </span>
              </>
            )}
          </div>

          <h4 className="font-display font-semibold text-sm mt-0.5 leading-snug">
            {e.title}
          </h4>

          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
            {e.description}
          </p>

          <div className="flex items-center justify-between gap-2 mt-2">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className={cn(
                  "text-[10px] px-1.5 py-0.5 rounded-full font-mono uppercase tracking-wider shrink-0",
                  "border",
                )}
                style={{
                  borderColor: `hsl(${colorVar[eventTypeColor[e.type]]} / 0.3)`,
                  color: `hsl(${colorVar[eventTypeColor[e.type]]})`,
                }}
              >
                {eventTypeLabel[e.type]}
              </span>

              {e.location && (
                <span className="text-[10px] text-muted-foreground truncate">
                  {e.location}
                </span>
              )}
            </div>

            {e.link && (
              <a
                href={e.link}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full transition hover:opacity-90"
                style={{
                  backgroundColor: `hsl(${colorVar[eventTypeColor[e.type]]} / 0.15)`,
                  color: `hsl(${colorVar[eventTypeColor[e.type]]})`,
                }}
              >
                Register <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
