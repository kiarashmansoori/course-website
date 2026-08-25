import connectDb from "@/configs/connectDb";
import Course from "@/models/Course";
import { adminAuth } from "@/utils/Auth";
import { returnFunction } from "@/utils/returnFunction";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const auth = adminAuth(req);
    if (!auth.isAdmin) {
      return auth;
    }

    await connectDb();

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const query = search ? { title: { $regex: search } } : {};

    const courses = await Course.find(query);
    return NextResponse.json({ success: true, courses }, { status: 200 });
  } catch (error) {
    console.log(error);
    return returnFunction(false, "SERVER ERROR", 500);
  }
}
