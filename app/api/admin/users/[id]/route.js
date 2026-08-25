import connectDb from "@/configs/connectDb";
import User from "@/models/User";
import { adminAuth } from "@/utils/Auth";
import { returnFunction } from "@/utils/returnFunction";
import { NextResponse } from "next/server";

export async function PATCH(req, { params }) {
  try {
    const auth = adminAuth(req);
    if (!auth.isAdmin) {
      return auth;
    }
    const { id } = await params;
    if (!id) {
      return returnFunction(false, "userId is requierd ", 401);
    }

    await connectDb();
    const user = await User.findById(id);
    if (!user) {
      return returnFunction(false, "user Not Found:/", 404);
    }

    const body = await req.json();
    const { name, role, email } = body;
    /// verify value later

    if (name !== undefined) user.name = name.trim() || "";
    if (email !== undefined) user.email = email.trim() || "";
    if (role !== undefined) user.role = role;
    await user.save();

    console.log(user);
    const upateUser = await User.findById(id).select("name role email phone");
    return NextResponse.json(
      {
        success: true,
        message: "user updated successfuly",
        user: upateUser,
      },
      { status: 200 },
    );
  } catch (error) {
    return returnFunction(false, `SERVER ERROR ${error}`, 500);
  }
}
