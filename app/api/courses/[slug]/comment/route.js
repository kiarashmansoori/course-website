import connectDb from "@/configs/connectDb";
import Comment from "@/models/Comment";
import Course from "@/models/Course";
import { getCurrentUser } from "@/utils/Auth";
import { returnFunction } from "@/utils/returnFunction";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function POST(req, { params }) {
  try {
    const currentUser = await getCurrentUser(req);
    if (!currentUser.success) {
      return currentUser;
    }

    await connectDb();

    const { userId } = currentUser;
    const { slug } = await params;
    const course = await Course.findOne({ slug });
    if (!course) {
      return returnFunction(false, "course Not Found", 404);
    }
    const { text } = await req.json();
    if (!text) {
      return returnFunction(false, "text is requierd", 401);
    }

    const newComment = await Comment.create({
      user: userId,
      course: course._id,
      text: text.trim(),
    });

    return NextResponse.json(
      {
        success: true,
        message: "New comment add succesfuly",
        comment: newComment,
      },
      { status: 200 },
    );
  } catch (error) {
    console.log(error);
    return returnFunction(false, "SERVER ERROR", 500);
  }
}
