"use client";
import CommentTable from "@/components/admin/CommentTable";
import Spinner from "@/components/Spinner";
import { Input } from "@/components/ui/input";
import axios from "axios";
import { useEffect, useState } from "react";

function Page() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  useEffect(() => {
    const getComment = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get("/api/admin/comment");
        console.log(data);
        console.log(data.comments);
        if (!data.success) throw new Error();
        setComments(data.comments || []);
      } catch (error) {
        setMessage({ text: "خطا در بارگزاری کامنت ها ", type: "error" });
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    getComment();
  }, []);
  if (loading) return <Spinner />;
  return (
    <div className="p-7 h-screen">
      <div className="shadow-[0_4px_10px_rgba(41,37,36,0.25)] px-5 py-3.5 h-full overflow-y-auto  ">
        <h2 className="text-3xl font-[Vazir] mb-6 mt-3.5">
          مدیریت نظر کاربران
        </h2>
        <div className="space-x-6">
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            className="lg:w-89 w-60 mb-2.5 p-5"
            placeholder="جستجو در متن.کاربر یا دوره.."
          />
          <select
            className="border border-stone-200 py-1.5 px-1 rounded-md"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">همه کامنت ها</option>
            <option value="approved">تایید شده</option>
            <option value="pending">در انتظار تایید</option>
          </select>
        </div>
        {comments.length === 0 ? (
          <p>هیچ کامنتی وجود نداره</p>
        ) : (
          <CommentTable comments={comments} />
        )}
      </div>
    </div>
  );
}

export default Page;
