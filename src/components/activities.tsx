"use client";

import { useTranslation } from "react-i18next";
import { Calendar, Users } from "lucide-react";

const activities = [
  {
    id: "gdg_uit",
    points: ["0", "1"],
  },
];

export default function Activities() {
  const { t } = useTranslation("activities");

  return (
    <div
      id="activities"
      className="border-b border-[var(--border-color)] flex justify-center w-full px-4 sm:px-6"
    >
      <div className="border-x border-[var(--border-color)] py-6 sm:py-10 px-4 sm:px-8 w-full max-w-[1440px] flex justify-center">
        <div className="flex flex-col gap-6 md:gap-8 w-full max-w-6xl cursor-default">
          <h1 className="font-bungee text-2xl sm:text-3xl font-bold text-[var(--text-hover)]">
            {t("title")}
          </h1>

          <div className="flex flex-col gap-4 w-full">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="relative flex flex-col py-5 px-6 border border-[var(--border-color)] rounded-br-xl rounded-tl-xl bg-[var(--background-color)] transition-colors duration-300 group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-noticed)] lg:text-[var(--text-color)] group-hover:text-[var(--text-noticed)] transition-colors">
                    {t(`items.${activity.id}.organization`)}
                  </h2>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full border border-[var(--border-color)] bg-[var(--background-hover)] opacity-85">
                      <Users className="w-3.5 h-3.5 shrink-0" />
                      {t(`items.${activity.id}.role`)}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full border border-[var(--border-color)] opacity-65">
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      {t(`items.${activity.id}.period`)}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 flex flex-col gap-2.5 bg-[var(--background-hover)]/60 px-5 py-4 rounded-lg list-disc list-inside text-sm sm:text-base leading-relaxed opacity-85">
                  {activity.points.map((pointIndex) => (
                    <li key={pointIndex} className="text-justify">
                      {t(`items.${activity.id}.points.${pointIndex}`)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
