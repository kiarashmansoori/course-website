"use client";
import Capture from "@/components/admin/Capture";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import axios from "axios";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import toast from "react-hot-toast";
const CKEditor = dynamic(() => import("@/components/CkEditor"), {
  ssr: false,
  loading: () => <p>درحال بارگزاری ویرایشگر..</p>,
});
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
const categoryLable = {
  Programming: " برنامه نویسی",
  Design: "طراحی",
  Marketing: "بازاریابی",
  Business: "کسب و کار",
};

function AddCourse() {
  const [chapters, setChapters] = useState([
    {
      title: "",
      lesson: [{ title: "", duration: "", isFree: false, videoUrl: "" }],
    },
  ]);
  const [thumbnailPreview, setThumbnailPreview] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    shortDescription: "",
    fullDescription: "<p>توضیحات کامل دوره را اینجا بنویسید...</p>",
    price: "",
    discountPrice: "",
    isFree: false,
    level: "beginner",
    status: "draft",
    category: "Programming",
  });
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
  async function addCourseHandler() {
    const validationEror = [];
    if (!formData.title.trim()) {
      validationEror.push("عنوان دوره الزامیست");
    }
    if (!thumbnail) {
      validationEror.push("کاور دوره الزامیست");
    }
    if (!formData.price && !formData.discountPrice) {
      validationEror.push("قیمت یا رایگان بودن دوره الزامیست");
    }
    if (validationEror.length > 0) {
      setErrors(validationEror);
      return;
    }

    setErrors([]);

    setLoading(true);

    const data = new FormData();
    data.append("title", formData.title);
    data.append("slug", formData.slug);
    data.append("shortDescription", formData.shortDescription);
    data.append("fullDescription", formData.fullDescription);
    data.append("price", formData.price || 0);
    data.append("discountPrice", formData.discountPrice || "");
    data.append("isFree", formData.isFree);
    data.append("level", formData.level);
    data.append("status", formData.status);
    data.append("category", formData.category);
    if (thumbnail) data.append("thumbnail", thumbnail);
    data.append("chapters", JSON.stringify(chapters));

    try {
      const res = await axios.post("/api/admin/courses/add", data);
      if (res.data.success) {
        toast.success("دوره با موفقیت اضافه شد");
        setFormData({
          title: "",
          slug: "",
          shortDescription: "",
          fullDescription: "<p>توضیحات کامل دوره را اینجا بنویسید...</p>",
          price: "",
          discountPrice: "",
          isFree: false,
          level: "beginner",
          status: "draft",
          category: "Programming",
        });
        setThumbnail(null);
        setThumbnailPreview(null);
        setChapters([
          {
            title: "",
            lesson: [{ title: "", duration: "", isFree: false, videoUrl: "" }],
          },
        ]);
      }
    } catch (error) {
      console.error(error);
      toast.error("خطای سرور بعدا امتحان");
    } finally {
      setLoading(false);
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
                value={formData.isFree}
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
          <div className="basis-1/2">
            <Label className="text-lg" htmlFor="status">
              دسته بندی
            </Label>
            <Select
              value={formData.category}
              onValueChange={(value) => handleSelectChange("category", value)}
            >
              <SelectTrigger id="category" className="w-full">
                <SelectValue> {categoryLable[formData.category]}</SelectValue>
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="Programming"> برنامه نویسی </SelectItem>
                <SelectItem value="Design">طراحی </SelectItem>
                <SelectItem value="Marketing">بازاریابی</SelectItem>
                <SelectItem value="Business">کسب و کار</SelectItem>
              </SelectContent>
            </Select>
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
            onClick={addCourseHandler}
            disabled={loading}
            className="w-full py-2 bg-stone-600 text-stone-100 rounded-md mt-5 cursor-pointer"
          >
            {loading ? "در حال ذخیره سازی دوره.." : "ذخیره دوره"}
          </button>
        </form>
        {/* {message && (
          <p className=" absolute top-10 bg-stone-200 h-16 p-3.5 left-30 text-red-400 mt-3.5 rounded-md">
            {" "}
            {message.message}
          </p>
        )} */}

        {errors.length > 0 && (
          <div className=" mt-5 rounded-md bg-red-50 p-4 border border-red-200">
            <ul className="list-disc pr-5 text-red-600 space-y-1">
              {errors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default AddCourse;
