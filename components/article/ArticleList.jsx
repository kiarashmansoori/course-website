import React from "react";
import ArticleListItem from "./ArticleListItem";

export default function ArticleList({ articles }) {
  return (
    <div className="flex flex-col gap-3 sm:gap-4">
      {articles.map((article) => (
        <ArticleListItem key={article.id} article={article} />
      ))}
    </div>
  );
}
