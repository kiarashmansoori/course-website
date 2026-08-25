import connectDb from "@/configs/connectDb";
import Course from "@/models/Course";
import { returnFunction } from "@/utils/returnFunction";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    await connectDb();
    const { searchParams } = new URL(req.url);
    const limit = parseInt(searchParams.get("limit")) || 4;

    const courses = await Course.find({ status: "published" })
      .sort({ createdAt: -1 })
      .limit(limit)
      .select(
        "title slug shortDescription thumbnail price discountPrice isFree level studentsCount",
      );

    return NextResponse.json({ success: true, courses });
  } catch (error) {
    console.log(error);
    return returnFunction(false, "SERVER ERROR", 500);
  }
}
