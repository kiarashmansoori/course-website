import connectDb from "@/configs/connectDb";
import Course from "@/models/Course";
import { adminAuth } from "@/utils/Auth";
import { returnFunction } from "@/utils/returnFunction";
import { NextResponse } from "next/server";
import path from "path";
import { writeFile, mkdir } from "fs/promises";

export async function POST(req) {
  try {
    await connectDb();

    // cheeck Dmin role
    const auth = adminAuth(req);
    if (!auth.isAdmin) {
      return auth;
    }
    //formData Parse
    const formdata = await req.formData();

    const title = formdata.get("title");
    const isFree = formdata.get("isFree") === true;
    const slug = formdata.get("slug");
    const category = formdata.get("category");
    const shortDescription = formdata.get("shortDescription");
    const fullDescription = formdata.get("fullDescription");
    const price = formdata.get("price");
    const discountPrice = formdata.get("discountPrice");
    const status = formdata.get("status");
    const level = formdata.get("level");
    const thumbnail = formdata.get("thumbnail");
    const chaptersrJson = formdata.get("chapters");

    // formData validation
    if (!title || title.length < 5) {
      return returnFunction(false, "عنوان دوره باید حداقل ۵ کاراکتر باشد", 401);
    }
    if (!fullDescription || fullDescription.length > 50) {
      return returnFunction(
        false,
        "توضیحات کامل ذوره باید حداقل ۵۰ کاراکتر باشد",
        401,
      );
    }
    if (!thumbnail || !(thumbnail instanceof File)) {
      return returnFunction(false, "تصویر کاور الزامیست", 401);
    }

    //chapters validation

    let chapters = [];
    if (chaptersrJson) {
      try {
        chapters = JSON.parse(chaptersrJson.toString());
        if (!Array.isArray(chapters) || chapters.length === 0) {
          return returnFunction(false, "حداقل یک فصل الزامیست", 400);
        }
        for (const chapter of chapters) {
          if (!chapter.title?.trim()) {
            return returnFunction(false, "عنوان هر قضل الزامیست ", 400);
          }
          if (!Array.isArray(chapter.lesson || chapter.lesson.length === 0)) {
            return returnFunction(false, "هر فصل حداقل یک درس نیاز دارد", 400);
          }
          for (const lesson of chapter.lesson) {
            if (!lesson.title?.trim()) {
              return returnFunction(false, "عنوان هر درس الزامیست ", 400);
            }
            if (!lesson.duration?.trim()) {
              return returnFunction(false, "مدت زمان هر درس الزامیست ", 400);
            }
          }
        }
      } catch (error) {
        return returnFunction(false, "فرمت درس ها یا فصل ها نامعتبر است", 400);
      }
    }

    // uniqe validation
    if (!slug) {
      return returnFunction(false, "مقدار sluge را وارد کنید", 401);
    }

    const existingSlug = await Course.findOne({ slug });
    if (existingSlug) {
      return returnFunction(
        false,
        `این sluge : ${slug} قبلا ثبت شده است لطفا از slug دیگری استفاده کنید`,
      );
    }

    //upload image

    const bytes = await thumbnail.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const fileName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(thumbnail.name)}`;
    const uploadDir = path.join(process.cwd(), "public", "images", "courses");
    await mkdir(uploadDir, { recursive: true });
    const filePath = path.join(uploadDir, fileName);
    await writeFile(filePath, buffer);
    const imageUrl = `/images/courses/${fileName}`;

    //save course
    const newCourse = new Course({
      title,
      thumbnail: imageUrl,
      slug,
      category,
      shortDescription,
      fullDescription,
      price: isFree ? 0 : Number(price),
      discountPrice: discountPrice ? Number(discountPrice) : null,
      status,
      level,
      chapters,
      lessonCount: chapters.reduce((sum, ch) => sum + ch.lesson.length, 0),
    });

    await newCourse.save();

    return NextResponse.json(
      { success: true, message: "دوره با موفقیت ثبت شد", course: newCourse },
      { status: 200 },
    );
  } catch (error) {
    console.log(error);
    return returnFunction(false, `${error} SEVER ERROR`, 500);
  }
}
