"use client";

import { useEffect, useState } from "react";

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

const WORKER_GITHUB_URL = "https://portfolio-views.lucifer7572.workers.dev/github";
const GITHUB_PROFILE_URL = "https://github.com/haardiksagar";

export default function GitHubActivity() {
  const [calendar, setCalendar] = useState<GitHubCalendar | null>(null);
  const [failed, setFailed] = useState(false);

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
    <div>
      <p className="font-display italic text-sm text-muted -mt-3 mb-6">
        A small record of showing up.
      </p>

      <div className="rounded-lg border border-neutral-800 bg-panel overflow-hidden p-5 sm:p-6">
        <div className="overflow-x-auto pb-2">
          {calendar ? (
            <div className="inline-flex flex-col gap-2 min-w-max">
              {/* Month Labels */}
              <div className="flex gap-[3px]">
                {getMonthLabels(calendar.weeks).map((label, wIdx) => (
                  <div
                    key={wIdx}
                    className="w-[10px] font-mono text-[10px] leading-none text-muted whitespace-nowrap overflow-visible"
                  >
                    {label ?? ""}
                  </div>
                ))}
              </div>

              {/* Contribution Grid */}
              <div className="flex gap-[3px]">
                {calendar.weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-[3px]">
                    {week.contributionDays.map((day) => (
                      <span
                        key={day.date}
                        title={`${day.contributionCount} contribution${
                          day.contributionCount === 1 ? "" : "s"
                        } on ${day.date}`}
                        className={`w-[10px] h-[10px] rounded-[2px] transition-colors ${
                          LEVEL_CLASS[day.contributionLevel] ?? LEVEL_CLASS.NONE
                        }`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ) : failed ? (
            <p className="font-mono text-xs text-muted py-6 text-center">
              Unable to load GitHub activity right now.
            </p>
          ) : (
            <div className="inline-flex gap-[3px] min-w-max animate-pulse">
              {Array.from({ length: 52 }).map((_, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-[3px]">
                  {Array.from({ length: 7 }).map((__, dIdx) => (
                    <span
                      key={dIdx}
                      className="w-[10px] h-[10px] rounded-[2px] bg-line opacity-40"
                    />
                  ))}
                </div>
              ))}
            </div>
          )}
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
    </div>
  );
}
