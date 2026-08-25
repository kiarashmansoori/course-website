import connectDb from "@/configs/connectDb";
import Comment from "@/models/Comment";
import Course from "@/models/Course";
import User from "@/models/User";
import { returnFunction } from "@/utils/returnFunction";

export async function GET(req, { params }) {
  try {
    await connectDb();
    const { slug } = await params;
    console.log(slug);
    const course = await Course.findOne({ slug });
    if (!course) {
      return returnFunction(false, "course Not Found", 404);
    }
    const comments = await Comment.find({
      course: course._id,
      isApproved: true,
    })
      .populate("user", "name email")
      .sort({ createAt: -1 })
      .lean();
    return returnFunction(true, comments, 200);
  } catch (error) {
    console.log(error);
    return returnFunction(false, "SERVER ERROR", 500);
  }
}
