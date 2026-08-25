import connectDb from "@/configs/connectDb";
import Course from "@/models/Course";
import { adminAuth } from "@/utils/Auth";
import { returnFunction } from "@/utils/returnFunction";
import { NextResponse } from "next/server";
import path from "path";
import { writeFile, mkdir } from "fs/promises";

export async function GET(req, { params }) {
  try {
    const auth = adminAuth(req);
    if (!auth.isAdmin) return auth;

    await connectDb();

    const { slug } = await params;

    if (!slug) {
      return returnFunction(false, "slug is required", 404);
    }

    const course = await Course.findOne({ slug });

    if (!course) {
      return returnFunction(false, "course not found", 404);
    }

    return NextResponse.json(
      {
        success: true,
        course,
      },
      { status: 200 },
    );
  } catch (error) {
    console.log(error);
    return returnFunction(false, "SERVER ERROR", 500);
  }
}

export async function DELETE(req, { params }) {
  try {
    const auth = adminAuth(req);
    if (!auth.isAdmin) return auth;

    await connectDb();

    const { slug } = await params;

    if (!slug) {
      return returnFunction(false, "slug is required", 404);
    }

    const result = await Course.deleteOne({ slug });

    if (result.deletedCount === 0) {
      return returnFunction(false, "course not found", 404);
    }

    return returnFunction(true, "delete successfully", 200);
  } catch (error) {
    console.log(error);
    return returnFunction(false, "SERVER ERROR", 500);
  }
}

export async function PUT(req, { params }) {
  try {
    await connectDb();

    const auth = adminAuth(req);
    if (!auth.isAdmin) return auth;

    const { slug: slugUrl } = await params;

    if (!slugUrl) {
      return returnFunction(false, "invalid slug", 400);
    }

    const course = await Course.findOne({ slug: slugUrl });

    if (!course) {
      return returnFunction(false, "course not found", 404);
    }

    // formData
    const formdata = await req.formData();

    const title = formdata.get("title");
    const updateSlug = formdata.get("slug");
    const shortDescription = formdata.get("shortDescription");
    const fullDescription = formdata.get("fullDescription");
    const price = formdata.get("price");
    const discountPrice = formdata.get("discountPrice");
    const status = formdata.get("status");
    const level = formdata.get("level");

    const isFree = formdata.get("isFree") === "true";

    const thumbnail = formdata.get("thumbnail");

    const chaptersJson = formdata.get("chapters");

    // validation

    if (!title || title.trim().length < 5) {
      return returnFunction(false, "عنوان دوره باید حداقل ۵ کاراکتر باشد", 400);
    }

    // chapters

    let chapters = [];

    if (chaptersJson) {
      try {
        chapters = JSON.parse(chaptersJson);

        if (!Array.isArray(chapters) || chapters.length === 0) {
          return returnFunction(false, "حداقل یک فصل الزامی است", 400);
        }

        for (const chapter of chapters) {
          if (!chapter.title?.trim()) {
            return returnFunction(false, "عنوان فصل الزامی است", 400);
          }

          if (!Array.isArray(chapter.lesson) || chapter.lesson.length === 0) {
            return returnFunction(false, "هر فصل حداقل یک درس نیاز دارد", 400);
          }

          for (const lesson of chapter.lesson) {
            if (!lesson.title?.trim()) {
              return returnFunction(false, "عنوان درس الزامی است", 400);
            }

            if (!lesson.duration?.trim()) {
              return returnFunction(false, "مدت زمان درس الزامی است", 400);
            }
          }
        }
      } catch (err) {
        return returnFunction(false, "فرمت فصل‌ها نامعتبر است", 400);
      }
    }

    // slug validation

    if (slugUrl !== updateSlug) {
      const existingSlug = await Course.findOne({
        slug: updateSlug,
      });

      if (existingSlug) {
        return returnFunction(false, "این اسلاگ قبلا ثبت شده است", 400);
      }
    }

    // upload image (اختیاری)

    let imageUrl = course.thumbnail;

    if (thumbnail && thumbnail instanceof File && thumbnail.size > 0) {
      const bytes = await thumbnail.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const fileName = `${Date.now()}-${Math.round(
        Math.random() * 1e9,
      )}${path.extname(thumbnail.name)}`;

      const uploadDir = path.join(process.cwd(), "public", "images", "courses");

      await mkdir(uploadDir, {
        recursive: true,
      });

      const filePath = path.join(uploadDir, fileName);

      await writeFile(filePath, buffer);

      imageUrl = `/images/courses/${fileName}`;
    }

    // update

    course.title = title;
    course.slug = updateSlug;
    course.shortDescription = shortDescription;
    course.fullDescription = fullDescription;
    course.isFree = isFree;
    course.price = isFree ? 0 : Number(price);
    course.discountPrice = discountPrice ? Number(discountPrice) : null;
    course.level = level;
    course.status = status;
    course.thumbnail = imageUrl;
    course.chapters = chapters;
    course.lessonCount = chapters.reduce(
      (sum, ch) => sum + ch.lesson.length,
      0,
    );

    await course.save();

    return NextResponse.json(
      {
        success: true,
        message: "دوره با موفقیت بروزرسانی شد",
        course,
      },
      { status: 200 },
    );
  } catch (error) {
    console.log(error);
    return returnFunction(false, "SERVER ERROR", 500);
  }
}
