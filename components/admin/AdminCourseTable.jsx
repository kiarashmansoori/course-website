"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Button } from "../ui/button";
import Image from "next/image";
import Spinner from "../Spinner";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

function AdminCourseTable({ courses, isLodaing, setCourses }) {
  const router = useRouter();
  return (
    <>
      {isLodaing && <Spinner />}
      <Table>
        <TableHeader className="text-right">
          <TableRow>
            <TableHead className="text-right">تصویر</TableHead>
            <TableHead className="text-right">عنوان دوره </TableHead>
            <TableHead className="text-right">قیمت</TableHead>
            <TableHead className="text-right">درس ها</TableHead>
            <TableHead className="text-right"> وضعیت</TableHead>
            <TableHead className="text-right"> تاریخ ایجاد</TableHead>
            <TableHead className="text-right">عملیات</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {courses.map((course) => (
            <Rows
              router={router}
              setCourses={setCourses}
              courses={course}
              key={course._id}
            />
          ))}
        </TableBody>
      </Table>
      {/* {open && (
        <AdminModalEditProfileUser
          setUser={setUser}
          modalForm={modalForm}
          setModalForm={setModalForm}
          open={open}
          setOpen={setOpen}
        />
      )} */}
      {/* <TablePagination total={total} page={page} setPage={setPage} /> */}
    </>
  );
}
function Rows({ courses, setCourses, router }) {
  async function removeCourseHandler(slug) {
    if (!confirm("مطمينی میخوای دوره رو حذف کنی ؟")) {
      return;
    }
    try {
      const { data } = await axios.delete(`/api/admin/courses/${slug}`);
      if (data.success) {
        setCourses((prev) => prev.filter((course) => course.slug != slug));
        toast.success("دوره با موفقیت حذف شد");
      } else {
        toast.error("خطا در حذف دوره");
      }
    } catch (error) {
      toast.error("خطای سرور لطفا بعدا دوباره امتحان کنید");
    }
  }
  function editCourseHandler(slug) {
    router.push(`/admin/courses/${slug}/edit`);
  }
  return (
    <TableRow>
      <TableCell>
        <Image
          src={courses.thumbnail}
          width={100}
          height={100}
          alt="تصویر دوره"
        ></Image>
      </TableCell>
      <TableCell>{courses.title || "_"}</TableCell>
      <TableCell>{courses.price || "_"}</TableCell>
      <TableCell>{courses.lessonCount}</TableCell>
      <TableCell>
        {courses.status == "draft" && (
          <span className="bg-stone-400 py-0.5 px-2 text-stone-950 rounded-md">
            پیشنویس
          </span>
        )}
        {courses.status == "published" && (
          <span className="bg-stone-400 py-0.5 px-2 text-stone-950 rounded-md">
            منتشر شده
          </span>
        )}
        {courses.status == "comingsoon" && (
          <span className="bg-stone-400 py-0.5 px-2 text-stone-950 rounded-md">
            بزودی
          </span>
        )}
      </TableCell>
      <TableCell>
        {new Date(courses.createdAt).toLocaleDateString("fa-IR")}
      </TableCell>
      <TableCell>
        <Button
          onClick={() => editCourseHandler(courses.slug)}
          className="text-xs bg-mauve-800 text-stone-200 cursor-pointer"
        >
          ویرایش
        </Button>
        <Button className="text-xs bg-mauve-700 text-stone-200 cursor-pointer">
          {courses.status === "draft" ? "انتشار" : "غیرفعال"}
        </Button>
        <Button
          onClick={() => removeCourseHandler(courses.slug)}
          className="text-xs bg-mauve-600 text-stone-200 cursor-pointer"
        >
          حذف
        </Button>
      </TableCell>
    </TableRow>
  );
}

export default AdminCourseTable;
