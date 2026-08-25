"use client";

import { useState } from "react";
import sanitize from "sanitize-html";

function CourseDescription({ course }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const cleanHtml = sanitize(course.fullDescription, {
    allowedTags: sanitize.defaults.allowedTags.concat(["img", "h1", "h2"]),
    allowedAttributes: {
      ...sanitize.defaults.allowedAttributes,
      img: ["src", "alt", "width", "height"],
      a: ["href", "target", "rel"],
    },
    selfClosing: ["img", "br", "hr"],
    transformTags: {
      a: (tagname, attribs) => ({
        tagName: "a",
        attribs: { ...attribs, target: "_blank", rel: "noopener noreferrer" },
      }),
    },
  });

  return (
    <div>
      <div className="mt-4 text-base leading-8 text-stone-700">
        {isExpanded ? (
          <p dangerouslySetInnerHTML={{ __html: cleanHtml }} />
        ) : (
          course.shortDescription
        )}
      </div>

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="mt-2 flex items-center gap-1 text-sm font-semibold text-violet-600"
      >
        {isExpanded ? "نمایش کمتر" : "مشاهده بیشتر"}
        <svg
          className={`transition-transform ${isExpanded ? "rotate-180" : ""}`}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
    </div>
  );
}

export default CourseDescription;
