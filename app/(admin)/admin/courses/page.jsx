"use client";
import AdminCourseTable from "@/components/admin/AdminCourseTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import axios from "axios";
import { useEffect, useState } from "react";

function Page() {
  const [isLodaing, setIsLoading] = useState(false);
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  useEffect(() => {
    const getcourses = async () => {
      setIsLoading(true);
      try {
        const { data } = await axios.get(`/api/admin/courses?search=${search}`);
        if (!data.success) throw new Error();
        setCourses(data.courses || []);
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };
    getcourses();
  }, [search]);

  return (
    <div className="p-7 h-screen">
      <div className="shadow-[0_4px_10px_rgba(41,37,36,0.25)] px-5 py-3.5 h-full overflow-y-auto ">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-[Vazir] mb-6 mt-3.5">مدیریت کاربران</h2>
          <Button className="py-5 bg-stone-800">+ اضافه کردن دوره جدید</Button>
        </div>
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          className="lg:w-89 w-60 mb-2.5 p-5"
          placeholder="جستجو در عنوان.دسته بندی..."
        />

        {courses.length === 0 ? (
          <p className="text-center text-stone-500 mt-7">
            هیچ دوره ایی یافت نشد...
          </p>
        ) : (
          <AdminCourseTable
            setCourses={setCourses}
            isLodaing={isLodaing}
            courses={courses}
          />
        )}
      </div>
    </div>
  );
}

export default Page;
