"use client";

import { useSyncExternalStore } from "react";
import { useTranslation } from "react-i18next";
import chocobo_gif from "../assets/chars/chocobo.gif";

const emptySubscribe = () => () => {};

const experiences = [
  {
    id: "tma",
    badge: "TMA",
    badgeClass: "bg-[#005BAA] text-white",
    startYear: 2026,
    startMonth: 12,
    isCurrent: true,
  },
];

function formatDuration(
  startYear: number,
  startMonth: number,
  t: (key: string) => string,
) {
  const now = new Date();
  const totalMonths =
    (now.getFullYear() - startYear) * 12 + (now.getMonth() + 1 - startMonth) + 1;

  if (totalMonths < 1) return "";

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts: string[] = [];

  if (years > 0) {
    parts.push(`${years} ${t(years === 1 ? "duration.yr" : "duration.yrs")}`);
  }
  if (months > 0) {
    parts.push(`${months} ${t(months === 1 ? "duration.mo" : "duration.mos")}`);
  }

  return parts.join(" ");
}

export default function MyExperiences() {
  const { t } = useTranslation("experience");
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  return (
    <div
      id="experiences"
      className="border-b border-[var(--border-color)] flex justify-center w-full px-4 sm:px-6"
    >
      <div className="border-x border-[var(--border-color)] py-6 sm:py-10 px-4 sm:px-8 w-full max-w-[1440px] flex justify-center">
        <div className="flex flex-col gap-6 md:gap-8 w-full max-w-6xl cursor-default">
          <div className="flex items-center justify-between gap-4">
            <h1 className="font-bungee text-2xl sm:text-3xl font-bold text-[var(--text-hover)]">
              {t("title")}
            </h1>
            <img
              src={chocobo_gif.src}
              alt=""
              className="-scale-x-100 h-10 sm:h-12 shrink-0"
            />
          </div>

          <div className="flex flex-col gap-4 w-full">
            {experiences.map((exp) => {
              const duration = mounted
                ? formatDuration(exp.startYear, exp.startMonth, t)
                : "";

              return (
                <div
                  key={exp.id}
                  className="flex items-start gap-4 py-5 px-6 border border-[var(--border-color)] rounded-br-xl rounded-tl-xl bg-[var(--background-color)] transition-colors duration-300 group"
                >
                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-lg border border-[var(--border-color)] flex items-center justify-center text-xs sm:text-sm font-bold tracking-wider select-none ${exp.badgeClass}`}
                    aria-hidden="true"
                  >
                    {exp.badge}
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg sm:text-xl font-bold leading-snug text-[var(--text-color)] group-hover:text-[var(--text-noticed)] transition-colors">
                        {t(`items.${exp.id}.role`)}
                      </h2>
                      {exp.isCurrent && (
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border border-[var(--text-positive)]/50 text-[var(--text-positive)]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-positive)]" />
                          {t("current")}
                        </span>
                      )}
                    </div>

                    <p className="text-sm sm:text-base font-medium opacity-90">
                      {t(`items.${exp.id}.company`)} · {t(`items.${exp.id}.type`)}
                    </p>

                    <p className="text-xs sm:text-sm opacity-65">
                      {t(`items.${exp.id}.period`)}
                      {duration ? ` · ${duration}` : ""}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
