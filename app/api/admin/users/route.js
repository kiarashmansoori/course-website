import connectDb from "@/configs/connectDb";
import User from "@/models/User";
import { adminAuth } from "@/utils/Auth";
import { returnFunction } from "@/utils/returnFunction";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const auth = adminAuth(req);

    if (!auth.isAdmin) {
      return auth;
    }

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search");
    const page = searchParams.get("page") || 1;
    const limit = 10;
    const query = search
      ? {
          $or: [
            { name: { $regex: search } },
            { email: { $regex: search } },
            { phone: { $regex: search } },
          ],
        }
      : {};

    await connectDb();
    const users = await User.find(query)
      .select("_id name role phone email isVerified createdAt ")
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    const total = await User.countDocuments(query);
    return NextResponse.json({ success: true, users, total }, { status: 200 });
  } catch (error) {
    return returnFunction(false, "cant get user SERVER-ERROR", 500);
  }
}
