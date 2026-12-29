"use client";

import { useEffect, useRef, useState } from "react";

type ContributionLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

type ContributionDay = {
  date: string;
  contributionCount: number;
  contributionLevel: ContributionLevel;
};

type ContributionWeek = {
  contributionDays: ContributionDay[];
};

type GitHubCalendar = {
  totalContributions: number;
  weeks: ContributionWeek[];
};

const LEVEL_CLASS: Record<ContributionLevel, string> = {
  NONE: "bg-line opacity-60",
  FIRST_QUARTILE: "bg-paper opacity-25",
  SECOND_QUARTILE: "bg-paper opacity-50",
  THIRD_QUARTILE: "bg-paper opacity-75",
  FOURTH_QUARTILE: "bg-paper opacity-100",
};

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function getMonthLabels(weeks: ContributionWeek[]): (string | null)[] {
  return weeks.map((week, idx) => {
    const firstDay = week.contributionDays[0];
    if (!firstDay) return null;
    const month = Number(firstDay.date.slice(5, 7)) - 1;
    if (idx === 0) {
      const nextFirstDay = weeks[1]?.contributionDays[0];
      const nextMonth = nextFirstDay
        ? Number(nextFirstDay.date.slice(5, 7)) - 1
        : month;
      return month === nextMonth ? MONTH_NAMES[month] : null;
    }
    const prevFirstDay = weeks[idx - 1]?.contributionDays[0];
    const prevMonth = prevFirstDay
      ? Number(prevFirstDay.date.slice(5, 7)) - 1
      : -1;
    return month !== prevMonth ? MONTH_NAMES[month] : null;
  });
}

function formatDateLabel(isoDate: string): string {
  const [year, monthStr, dayStr] = isoDate.split("-");
  const monthName = MONTH_NAMES[Number(monthStr) - 1] ?? monthStr;
  return `${monthName} ${Number(dayStr)}, ${year}`;
}

type HoveredCell = {
  day: ContributionDay;
  x: number;
  y: number;
};

const WORKER_GITHUB_URL = "https://portfolio-views.lucifer7572.workers.dev/github";
const GITHUB_PROFILE_URL = "https://github.com/haardiksagar";

export default function GitHubActivity() {
  const [calendar, setCalendar] = useState<GitHubCalendar | null>(null);
  const [failed, setFailed] = useState(false);
  const [hovered, setHovered] = useState<HoveredCell | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;

    const loadActivity = async () => {
      try {
        const res = await fetch(WORKER_GITHUB_URL);
        if (!res.ok) throw new Error("Failed to fetch GitHub activity");
        const data: GitHubCalendar = await res.json();
        if (active && Array.isArray(data.weeks)) {
          setCalendar(data);
        }
      } catch (err) {
        console.error("Failed to fetch GitHub activity", err);
        if (active) setFailed(true);
      }
    };

    loadActivity();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <p className="font-display italic text-sm text-muted -mt-3 mb-6">
        A small record of showing up.
      </p>

      <div className="rounded-lg border border-neutral-800 bg-panel p-2.5 sm:p-3.5">
        <div ref={containerRef} className="relative">
          {calendar ? (
            <div className="flex flex-col gap-2 w-full">
              {/* Month Labels */}
              <div
                className="grid gap-[2px] w-full"
                style={{
                  gridTemplateColumns: `repeat(${calendar.weeks.length}, minmax(0, 1fr))`,
                }}
              >
                {getMonthLabels(calendar.weeks).map((label, wIdx) => (
                  <div
                    key={wIdx}
                    className="font-mono text-[9px] sm:text-[10px] leading-none text-muted whitespace-nowrap overflow-visible"
                  >
                    {label ?? ""}
                  </div>
                ))}
              </div>

              {/* Contribution Grid */}
              <div
                className="grid gap-[2px] w-full"
                style={{
                  gridTemplateColumns: `repeat(${calendar.weeks.length}, minmax(0, 1fr))`,
                }}
              >
                {calendar.weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-[2px]">
                    {week.contributionDays.map((day) => {
                      const isHovered = hovered?.day.date === day.date;
                      return (
                        <span
                          key={day.date}
                          onMouseEnter={(e) => {
                            const cellRect = e.currentTarget.getBoundingClientRect();
                            const boxRect = containerRef.current?.getBoundingClientRect();
                            if (!boxRect) return;
                            setHovered({
                              day,
                              x: cellRect.left - boxRect.left + cellRect.width / 2,
                              y: cellRect.top - boxRect.top - 8,
                            });
                          }}
                          onMouseLeave={() => setHovered(null)}
                          className={`w-full aspect-square rounded-[2px] transition-colors cursor-default ${
                            isHovered
                              ? "bg-[#22c55e] opacity-100 ring-2 ring-[#22c55e]/35"
                              : LEVEL_CLASS[day.contributionLevel] ?? LEVEL_CLASS.NONE
                          }`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          ) : failed ? (
            <p className="font-mono text-xs text-muted py-6 text-center">
              Unable to load GitHub activity right now.
            </p>
          ) : (
            <div
              className="grid gap-[2px] w-full animate-pulse"
              style={{
                gridTemplateColumns: "repeat(53, minmax(0, 1fr))",
              }}
            >
              {Array.from({ length: 53 }).map((_, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-[2px]">
                  {Array.from({ length: 7 }).map((__, dIdx) => (
                    <span
                      key={dIdx}
                      className="w-full aspect-square rounded-[2px] bg-line opacity-40"
                    />
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-dashed border-line mt-4 pt-3 flex items-center justify-end gap-2">
          <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-muted">
            LESS
          </span>
          <div className="flex items-center gap-[3px]">
            {(
              [
                "NONE",
                "FIRST_QUARTILE",
                "SECOND_QUARTILE",
                "THIRD_QUARTILE",
                "FOURTH_QUARTILE",
              ] as ContributionLevel[]
            ).map((level) => (
              <span
                key={level}
                className={`w-[10px] h-[10px] rounded-[2px] border border-line ${LEVEL_CLASS[level]}`}
              />
            ))}
          </div>
          <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-muted">
            MORE
          </span>
        </div>
      </div>

      <div className="border-t border-line mt-5 pt-4 flex items-center justify-between gap-4">
        <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-muted">
          {calendar
            ? `${calendar.totalContributions.toLocaleString()} contributions in the last year`
            : failed
            ? "--- contributions in the last year"
            : "Loading contributions..."}
        </span>

        <a
          href={GITHUB_PROFILE_URL}
          target="_blank"
          rel="noreferrer"
          className="font-mono text-[11px] tracking-[0.15em] uppercase text-muted hover:text-gold transition-colors inline-flex items-center gap-1.5 shrink-0"
        >
          GITHUB
          <span aria-hidden="true" className="text-gold">
            ↗
          </span>
        </a>
      </div>
      {hovered && (
        <div
          role="tooltip"
          style={{
            left: hovered.x,
            top: hovered.y,
            transform: "translate(-50%, -100%)",
          }}
          className="absolute z-50 pointer-events-none rounded bg-[#0B0B0C] text-[#F2F1EC] border border-neutral-800 px-3 py-2 shadow-lg font-mono text-[11px] leading-snug whitespace-nowrap"
        >
          <div className="font-medium">
            {formatDateLabel(hovered.day.date)}
          </div>
          <div className="text-[#8B8B8D]">
            {hovered.day.contributionCount} contribution
            {hovered.day.contributionCount === 1 ? "" : "s"}
          </div>
        </div>
      )}
    </div>
  );
}
