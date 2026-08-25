"use client";

import { FiPlay } from "react-icons/fi";

export default function EpisodeRow({ title, episodeNumber, time, duration }) {
  return (
    <div
      dir="rtl"
      className="flex items-center gap-3 rounded-xl border border-neutral-200 p-3 transition hover:border-indigo-200 hover:bg-indigo-50/40 sm:gap-4 sm:p-4"
    >
      <button
        aria-label="پخش"
        className="flex h-9 w-9 cursor-pointer shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 transition hover:bg-indigo-600 hover:text-white sm:h-10 sm:w-10"
      >
        <FiPlay className="h-3.5 w-3.5" />
      </button>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm lg:text-base font-medium text-neutral-900">
          {title}
        </p>
        <p className="mt-0.5 text-xs lg:text-sm text-neutral-400">
          اپیزود {episodeNumber} · {time}
        </p>
      </div>

      <span className="shrink-0 text-xs lg:text-sm font-medium text-indigo-500">
        {duration}
      </span>
    </div>
  );
}
