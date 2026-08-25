"use client";
import { useEffect, useState } from "react";
import CourseCard from "./CourseCard";
import axios from "axios";
import toast from "react-hot-toast";
import Spinner from "../Spinner";

function LastCourse() {
  const [loading, setLoading] = useState(false);
  const [courses, setCourses] = useState([]);
  useEffect(() => {
    const getLatestCourse = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`/api/courses/latest`);
        if (!data.success) toast.error("مشکلی در بارگزاری دوره ها ");
        setCourses(data.courses || []);
      } catch (error) {
        console.log(error);
        toast.error("خطای سرور بعدا تلاش کنید");
      } finally {
        setLoading(false);
      }
    };
    getLatestCourse();
  }, []);

  return (
    <div className="bg-white px-10 lg:px-10 pt-7">
      {loading ? (
        <Spinner />
      ) : (
        <>
          <h1 className="relative inline-block mb-6 text-sm lg:text-2xl font-bold">
            <span className="relative z-10">آخرین دوره‌های آموزشی</span>
            <span className="absolute left-0 bottom-1 w-full h-1.5 lg:h-3 bg-stone-400 rounded"></span>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {courses.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default LastCourse;
