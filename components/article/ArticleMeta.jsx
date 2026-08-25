import React from "react";
import { Clock, Eye } from "lucide-react";

export default function ArticleMeta({ readTime, views, className = "" }) {
  return (
    <div className={`flex items-center gap-4 text-xs text-slate-400 ${className}`}>
      <span className="flex items-center gap-1">
        <Clock className="h-3.5 w-3.5" />
        {readTime}
      </span>
      {views && (
        <span className="flex items-center gap-1">
          <Eye className="h-3.5 w-3.5" />
          {views}
        </span>
      )}
    </div>
  );
}
