"use client";
import Capture from "@/components/admin/Capture";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import dynamic from "next/dynamic";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
const levelLabel = {
  beginner: "مبتدی",
  intermediate: "متوسط",
  advanced: "پیشرفته",
};
const statusLable = {
  draft: "پیش نویس",
  published: "درحال انتشار",
  comingsoon: "بزودی",
};

const CKEditor = dynamic(() => import("@/components/CkEditor"), {
  ssr: false,
  loading: () => <p>درحال بارگزاری ویرایشگر..</p>,
});

function EditCourse() {
  const router = useRouter;
  const { slug } = useParams();
  const [thumbnailPreview, setThumbnailPreview] = useState(null);
  const [chapters, setChapters] = useState([]);
  const [thumbnail, setThumbnail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ message: "", type: "" });
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    shortDescription: "",
    fullDescription: "",
    price: "",
    discountPrice: "",
    isFree: false,
    level: "beginner",
    status: "draft",
  });
  useEffect(() => {
    const getCourse = async () => {
      if (!slug) return;
      try {
        const { data } = await axios.get(`/api/admin/courses/${slug}`);
        const course = data.course;
        console.log(course);

        setFormData({
          title: course.title || "",
          slug: course.slug || "",
          shortDescription: course.shortDescription || "",
          fullDescription: course.fullDescription || "",
          price: course.isFree ? "" : course.price || "",
          discountPrice: course.discountPrice || "",
          isFree: course.isFree || false,
          level: course.level || "beginner",
          status: course.status || "draft",
        });
        setThumbnail(course.thumbnail || "");
        setThumbnailPreview(course.thumbnail || "");
        setChapters(
          course.chapters && course.chapters.length > 0
            ? course.chapters
            : [
                {
                  title: "",
                  lesson: [
                    { title: "", duration: "", isFree: false, videoUrl: "" },
                  ],
                },
              ],
        );
        setMessage({ message: "", type: "" });
      } catch (error) {
        setMessage({
          message: error.message || " خطاس سرور بهدا امتحان کنسد",
          type: error,
        });
      }
    };
    getCourse();
  }, [slug]);
  function handleThumbnailChane(e) {
    const file = e.target.files[0];
    if (file) {
      setThumbnail(file);
      setThumbnailPreview(URL.createObjectURL(file));
    }
  }
  function handleSelectChange(id, value) {
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  }
  function handleChange(e) {
    const { id, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: type === "checkbox" ? checked : value,
    }));
  }
  async function editCourseHandler() {
    try {
      if (!formData.title.trim()) {
        setMessage({ message: "عنوان دوره الزامیست", type: "error" });
      }
      setMessage({ message: "", type: "" });

      const update = new FormData();
      update.append("title", formData.title);
      update.append("slug", formData.slug);
      update.append("shortDescription", formData.shortDescription);
      update.append("fullDescription", formData.fullDescription);
      update.append("price", formData.price || 0);
      update.append("discountPrice", formData.discountPrice || "");
      update.append("isFree", formData.isFree);
      update.append("level", formData.level);
      update.append("status", formData.status);
      if (thumbnail) update.append("thumbnail", thumbnail);
      update.append("chapters", JSON.stringify(chapters));

      const { data } = await axios.put(`/api/admin/courses/${slug}`, update);
      if (data.success) {
        setMessage({
          message: "دوره با موفقیت بروزرسانی شد ",
          type: "success",
        });
        toast.success("دوره با موفقیت بروزرسانی شد");
        if (data.course?.slug && data.course.slug !== slug) {
          router.push(`/admin/course/${data.course.slug}/edit`);
        }
      } else {
        setMessage({ message: data.message || "خطا در بروزرسانی دوره" });
      }
    } catch (error) {
      toast.error("خطایی در سرور رخ داده");
    }
  }

  return (
    <div className="p-7 h-screen">
      <div className="shadow-[0_4px_10px_rgba(41,37,36,0.25)] px-5 py-3.5 h-full overflow-y-auto ">
        <h2 className="text-center text-3xl font-[Vazir] ">
          اضافه کردن دوره جدید
        </h2>
        <form>
          <div className="grid gap-2 mt-5">
            <Label className="text-lg" htmlFor="title">
              عنوان دوره *
            </Label>
            <Input
              onChange={handleChange}
              className="py-5"
              id="title"
              value={formData.title}
              placeholder="مثال : اموزش کامل از صفر تا صد REACT"
              required
            />
          </div>
          <div className="grid gap-2 mt-5">
            <Label className="text-lg" htmlFor="slug">
              آدرس URL دوره (slug)
            </Label>
            <Input
              onChange={handleChange}
              className="py-5"
              id="slug"
              value={formData.slug}
              dir="ltr"
              placeholder="مثال : react-ja-complete-guid"
            />
          </div>
          <div className="grid gap-2 mt-5">
            <Label className="text-lg" htmlFor="shortDescription">
              توضیحات کوتاه (حداکثر 300 کاراکتر)
            </Label>
            <Textarea
              onChange={handleChange}
              id="shortDescription"
              value={formData.shortDescription}
              maxLength={300}
              placeholder="خلاصه ایی از دوره برای نمایش روی کارت"
            />
          </div>
          <div className="space-y-2 mt-5 hidden lg:block">
            <Label className="text-lg">توضیحات کامل دوره *</Label>
            <CKEditor
              data={formData.fullDescription}
              onChange={(data) =>
                setFormData((prev) => ({ ...prev, fullDescription: data }))
              }
            />
          </div>
          <div className="flex lg:flex-row flex-col gap-2 mt-5">
            <div>
              <Label className="text-lg" htmlFor="price">
                قیمت (تومان)
              </Label>
              <Input
                onChange={handleChange}
                className="py-5 w-75"
                id="price"
                value={formData.price}
              />
            </div>
            <div>
              <Label className="text-lg" htmlFor="discountPrice">
                قیمت با تخفیف
              </Label>
              <Input
                onChange={handleChange}
                className="py-5 w-75"
                id="discountPrice"
                value={formData.discountPrice}
              />
            </div>
            <div className="flex items-center gap-2">
              <Input
                onChange={handleChange}
                type="checkbox"
                className="w-4"
                id="isFree"
                checked={formData.isFree}
              />
              <Label className="text-lg" htmlFor="discount">
                دوره رایگان
              </Label>
            </div>
          </div>
          <div className="flex gap-2 mt-5 w-full lg:flex-row flex-col">
            <div className="basis-1/2">
              <Label className="text-lg" htmlFor="level">
                سطح دوره
              </Label>
              <Select
                value={formData.level}
                onValueChange={(value) => handleSelectChange("level", value)}
              >
                <SelectTrigger id="level" className="w-full">
                  <SelectValue>{levelLabel[formData.level]}</SelectValue>
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="beginner"> مبتدی</SelectItem>
                  <SelectItem value="intermediate">متوسط</SelectItem>
                  <SelectItem value="advanced">پیشرفته</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="basis-1/2">
              <Label className="text-lg" htmlFor="status">
                وضعیت انتشار
              </Label>
              <Select
                value={formData.status}
                onValueChange={(value) => handleSelectChange("status", value)}
              >
                <SelectTrigger id="status" className="w-full">
                  <SelectValue> {statusLable[formData.status]}</SelectValue>
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="draft"> پیش نویس</SelectItem>
                  <SelectItem value="published">درحال انتشار</SelectItem>
                  <SelectItem value="comingsoon">بزودی</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid gap-2 mt-5">
            <Label className="text-lg" htmlFor="slug">
              تصویر کاور دوره *
            </Label>
            <Input
              type="file"
              id="slug"
              accept="image/*"
              required
              onChange={handleThumbnailChane}
            />
            {thumbnailPreview && (
              <Image
                src={thumbnailPreview}
                height={200}
                width={300}
                alt="پیش نمایش کاور"
              />
            )}
          </div>
          <Capture chapters={chapters} setChapters={setChapters} />

          <button
            type="button"
            onClick={editCourseHandler}
            disabled={loading}
            className="w-full py-2 bg-stone-600 text-stone-100 rounded-md mt-5 cursor-pointer"
          >
            {loading ? "در حال  ویرایش دوره.." : "ویرایش دوره"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditCourse;
