function UserComment({ comments }) {
  function formatDate(date) {
    return new Date(date).toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  return (
    <div
      dir="rtl"
      className="bg-stone-100 space-y-5 rounded-md border border-stone-200 p-5"
    >
      <div className="flex justify-between">
        <div className="flex gap-4 items-center">
          <div className="bg-violet-500 h-7 w-7 lg:h-10 lg:w-10 lg:text-xl text-stone-50 flex items-center justify-center rounded-full">
            {comments.user?.name?.[0] || "ک"}
          </div>
          <div className="lg:text-xl font-semibold">{comments.user.name}</div>
        </div>
        <div className="text-stone-600 text-xs lg:text-md">
          {formatDate(comments.createdAt)}
        </div>
      </div>
      <div className="lg:text-lg text-stone-600">{comments.text}</div>
    </div>
  );
}

export default UserComment;
