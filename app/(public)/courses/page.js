"use client";

import CourseCard from "@/components/courses/CourseCard";
import CoursesHero from "@/components/courses/CoursesHero";
import FiltersSidebar from "@/components/courses/FiltersSidebar";
import SearchFilterBar from "@/components/courses/SearchFilterBar";
import Spinner from "@/components/Spinner";
import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function Page() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [courses, setCourses] = useState([]);
  const [price, setPrice] = useState(6000000);
  let course;
  useEffect(() => {
    const getLatestCourse = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`api/courses/course?search=${search}`);
        if (!data.success) toast.error("مشکلی در بارگزاری دوره ها ");
        setCourses(data.course);
      } catch (error) {
        console.log(error);
        toast.error("خطای سرور بعدا تلاش کنید");
      } finally {
        setLoading(false);
      }
    };
    getLatestCourse();
  }, [search]);

  course = courses.filter((c) => {
    const categoryMatch = category ? c.category === category : true;

    const priceMatch = c.price <= price;

    return categoryMatch && priceMatch;
  });

  return (
    <div className="min-h-screen bg-white">
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <CoursesHero />

        <div className="mt-8 flex flex-col gap-8 lg:flex-row">
          <FiltersSidebar price={price} setPrice={setPrice} />

          <div className="flex-1">
            <SearchFilterBar
              search={search}
              setSearch={setSearch}
              category={category}
              setCategory={setCategory}
              setPrice={setPrice}
            />

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {loading ? (
                <Spinner />
              ) : (
                course.map((course) => (
                  <CourseCard
                    key={course.title}
                    course={course}
                    loading={loading}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
