"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

function Page() {
  const router = useRouter();
  const handleLogout = async () => {
    const res = await axios.post("/api/auth/logout");
    if (res.status) {
      toast.success("خروج با موفقیت");
      router.push("/auth");
    } else {
      toast.error("خطا هنگام خروج از حساب کاربری");
    }
  };
  return (
    <>
      <h1 className="text-slate-100">admin</h1>
      <button className="text-slate-100 cursor-pointer" onClick={handleLogout}>
        logOut
      </button>
    </>
  );
}

export default Page;
