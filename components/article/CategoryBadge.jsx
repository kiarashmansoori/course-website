import React from "react";

/**
 * Small colored pill used to tag an article with its category.
 * `tone` switches the palette per category so each topic reads distinctly
 * while staying inside the same purple-led system.
 */
const TONE_STYLES = {
  design: "bg-violet-100 text-violet-700",
  marketing: "bg-fuchsia-100 text-fuchsia-700",
  business: "bg-indigo-100 text-indigo-700",
  frontend: "bg-purple-100 text-purple-700",
  featured: "bg-white/15 text-white backdrop-blur-sm",
};

export default function CategoryBadge({ label, tone = "design", icon: Icon, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${TONE_STYLES[tone]} ${className}`}
    >
      {Icon && <Icon className="h-3.5 w-3.5" strokeWidth={2.5} />}
      {label}
    </span>
  );
}
