import connectDb from "@/configs/connectDb";
import Course from "@/models/Course";
import { returnFunction } from "@/utils/returnFunction";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    await connectDb();
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const query = search ? { title: { $regex: search } } : {};

    const course = await Course.find(query);

    return NextResponse.json({ success: true, course });
  } catch (error) {
    console.log(error);
    return returnFunction(false, "SERVER ERROR", 500);
  }
}
