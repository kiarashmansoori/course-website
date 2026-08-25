import connectDb from "@/configs/connectDb";
import Comment from "@/models/Comment";
import { adminAuth } from "@/utils/Auth";
import { returnFunction } from "@/utils/returnFunction";
import User from "@/models/User";
import Course from "@/models/Course";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const auth = adminAuth(req);
    if (!auth.isAdmin) {
      return auth;
    }
    await connectDb();
    /// paination
    // const { searchParams } = new URL(req.url);
    // const page = searchParams.get("page") || 1;
    // const limit = 5;

    const comments = await Comment.find()
      .populate("user", " name phone -_id")
      .populate("course", "title slug -_id")
      //   .skip((page - 1) * limit)
      //   .limit(limit)
      .sort({ createdAt: -1 })
      .lean();

    const total = await Comment.countDocuments();

    return NextResponse.json(
      { success: true, comments, total },
      { status: 200 },
    );
  } catch (error) {
    console.log(error);
    return returnFunction(false, "SERVER ERROR", 500);
  }
}
