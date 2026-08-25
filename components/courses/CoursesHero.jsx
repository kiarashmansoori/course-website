"use client";

import { FiPlay, FiUsers, FiStar, FiFilm } from "react-icons/fi";

const stats = [
  { icon: FiPlay, value: "+۱۲۰", label: "دوره" },
  { icon: FiUsers, value: "+۲۵,۰۰۰", label: "دانشجو" },
  { icon: FiStar, value: "۴.۸", label: "میانگین امتیاز" },
];

export default function CoursesHero() {
  return (
    <section
      dir="rtl"
      className="relative w-full overflow-hidden rounded-2xl bg-neutral-950 px-6 py-10 sm:px-10 sm:py-12 md:px-14"
    >
      <div className="absolute -left-10 top-1/2 hidden h-56 w-56 -translate-y-1/2 rounded-full bg-indigo-600/30 blur-3xl md:block" />

      <div className="relative z-10 flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-lg">
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            دوره های آموزشی
          </h1>
          <p className="mt-2 text-sm leading-7 text-neutral-400 sm:text-[15px]">
            مهارت های آینده را یاد بگیرید و مسیر شغلی خود را متحول کنید.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-6 sm:gap-8">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-indigo-400/30 text-indigo-400">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-sm font-bold text-white">{value}</div>
                  <div className="text-xs text-neutral-400">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 p-8 md:flex">
          <FiFilm className="h-20 w-20 text-indigo-400" />
        </div>
      </div>
    </section>
  );
}
