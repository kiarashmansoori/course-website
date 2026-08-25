import React from "react";

/**
 * The rounded gradient tile shown at the start (visually right, since RTL)
 * of each list row, carrying the category's icon.
 */
const TONE_GRADIENTS = {
  design: "from-violet-500 to-purple-700",
  marketing: "from-fuchsia-500 to-purple-700",
  business: "from-indigo-500 to-purple-700",
  frontend: "from-purple-600 to-slate-800",
};

export default function ArticleIconTile({ icon: Icon, tone = "design" }) {
  return (
    <div
      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br sm:h-16 sm:w-16 ${TONE_GRADIENTS[tone]}`}
    >
      <Icon className="h-6 w-6 text-white sm:h-7 sm:w-7" strokeWidth={1.75} />
    </div>
  );
}
