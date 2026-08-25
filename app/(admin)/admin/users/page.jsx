"use client";

import AdminTable from "@/components/admin/AdminTable";
import Spinner from "@/components/Spinner";
import { Input } from "@/components/ui/input";
import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

function Page() {
  const [isLodaing, setIsLoading] = useState(true);
  const [user, setUser] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  useEffect(() => {
    const getUser = async () => {
      try {
        const { data } = await axios.get(
          `/api/admin/users?page=${page}&&search=${search}`,
        );
        if (data.success) {
          setUser(data.users);
          setTotal(data.total);
        }
      } catch (error) {
        toast.error("مشکل از سروره مجدد تلاش کنید");
      } finally {
        setIsLoading(false);
      }
    };
    getUser();
  }, [search, page]);

  if (isLodaing) return <Spinner />;
  return (
    <div className="p-7 h-screen">
      <div className="shadow-[0_4px_10px_rgba(41,37,36,0.25)] px-5 py-3.5 h-full overflow-y-auto  ">
        <h2 className="text-3xl font-[Vazir] mb-6 mt-3.5">مدیریت کاربران</h2>
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          className="lg:w-89 w-60 mb-2.5 p-5"
          placeholder="جستجو در نام.شماره یا ایمیل.."
        />
        <AdminTable
          users={user}
          setUser={setUser}
          total={total}
          page={page}
          setPage={setPage}
        />
      </div>
    </div>
  );
}

export default Page;
